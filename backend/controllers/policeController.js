const Police = require('../models/Police');
const Complaint = require('../models/Complaint');

// @desc Get Police Dashboard Stats & Emergency Cases
// @route GET /api/police/dashboard
exports.getPoliceDashboard = async (req, res) => {
  try {
    let stationCode = 'NDLS';
    if (req.user && req.user.role === 'police') {
      const police = await Police.findOne({ userId: req.user.id });
      if (police) stationCode = police.assignedStation;
    }

    const emergencyCases = await Complaint.find({
      nextStation: stationCode,
      emergencyLevel: 'Critical SOS',
      status: { $ne: 'Closed' }
    }).sort({ createdAt: -1 });

    const activeCases = await Complaint.find({
      nextStation: stationCode,
      status: { $in: ['Pending', 'Police Assigned', 'Police On the Way'] }
    }).sort({ createdAt: -1 });

    const totalResolved = await Complaint.countDocuments({
      nextStation: stationCode,
      status: { $in: ['Resolved', 'Closed'] }
    });

    const officersOnDuty = await Police.find({
      assignedStation: stationCode,
      dutyStatus: 'on_duty'
    });

    res.json({
      success: true,
      stats: {
        stationCode,
        emergencyCount: emergencyCases.length,
        activeCount: activeCases.length,
        resolvedCount: totalResolved,
        onDutyCount: officersOnDuty.length
      },
      emergencyCases,
      activeCases,
      officersOnDuty
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Accept Complaint Case
// @route PUT /api/police/accept/:id
exports.acceptCase = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({ complaintId: req.params.id });
    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found' });

    let officerName = req.user ? req.user.name : 'Officer';
    let officerBadge = req.user ? req.user.badgeNumber || 'RPF-POLICE' : 'RPF-POLICE';
    let officerPhone = req.user ? req.user.phone : '+91 9800000000';

    const policeProfile = await Police.findOne({ userId: req.user ? req.user.id : null });
    if (policeProfile) {
      policeProfile.dutyStatus = 'en_route';
      await policeProfile.save();
    }

    complaint.status = 'Police On the Way';
    complaint.assignedPolice = {
      policeId: policeProfile ? policeProfile._id : null,
      officerName,
      officerBadge,
      officerPhone,
      assignedAt: new Date()
    };

    complaint.timeline.push({
      status: 'Police On the Way',
      title: `Officer ${officerName} accepted the case and is en-route`,
      timestamp: new Date()
    });

    await complaint.save();

    res.json({ success: true, message: 'Case accepted successfully', complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Update Police Duty Status
// @route PUT /api/police/duty-status
exports.updateDutyStatus = async (req, res) => {
  try {
    const { dutyStatus } = req.body;
    const police = await Police.findOne({ userId: req.user.id });
    if (!police) return res.status(404).json({ success: false, message: 'Police record not found' });

    police.dutyStatus = dutyStatus;
    await police.save();

    res.json({ success: true, police });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
