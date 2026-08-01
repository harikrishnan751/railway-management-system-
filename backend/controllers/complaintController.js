const Complaint = require('../models/Complaint');
const Police = require('../models/Police');
const Notification = require('../models/Notification');

// Generate unique Complaint ID
const generateComplaintId = () => {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `RC-2026-${randomNum}`;
};

// @desc Create New Complaint
// @route POST /api/complaints
exports.createComplaint = async (req, res) => {
  try {
    const {
      passengerName,
      passengerPhone,
      pnrNumber,
      trainNumber,
      coach,
      seatNumber,
      currentStation,
      nextStation,
      category,
      description,
      emergencyLevel,
      gpsLocation
    } = req.body;

    const complaintId = generateComplaintId();
    let imageUrl = '';
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    // Auto-match police officer assigned to the next station
    let assignedPoliceData = {};
    const availablePolice = await Police.findOne({
      assignedStation: (nextStation || 'NDLS').toUpperCase(),
      dutyStatus: 'on_duty'
    });

    if (availablePolice) {
      assignedPoliceData = {
        policeId: availablePolice._id,
        officerName: availablePolice.name,
        officerBadge: availablePolice.badgeNumber,
        officerPhone: availablePolice.phone,
        assignedAt: new Date()
      };
      availablePolice.activeCasesCount += 1;
      await availablePolice.save();
    }

    const initialStatus = availablePolice ? 'Police Assigned' : 'Pending';

    const complaint = await Complaint.create({
      complaintId,
      passengerId: req.user ? req.user.id : null,
      passengerName: passengerName || (req.user ? req.user.name : 'Passenger'),
      passengerPhone: passengerPhone || (req.user ? req.user.phone : '+91 9999999999'),
      pnrNumber,
      trainNumber,
      coach,
      seatNumber,
      currentStation: currentStation ? currentStation.toUpperCase() : 'EN ROUTE',
      nextStation: nextStation ? nextStation.toUpperCase() : 'NDLS',
      category,
      description,
      imageUrl,
      emergencyLevel: emergencyLevel || 'Normal',
      status: initialStatus,
      assignedPolice: assignedPoliceData,
      timeline: [
        { status: 'Pending', title: 'Complaint Registered', timestamp: new Date() },
        ...(availablePolice ? [{ status: 'Police Assigned', title: `Assigned to Officer ${availablePolice.name}`, timestamp: new Date() }] : [])
      ],
      gpsLocation: gpsLocation ? JSON.parse(gpsLocation) : undefined
    });

    // Create system notification
    await Notification.create({
      recipientRole: 'police',
      title: `New ${emergencyLevel || 'Normal'} Complaint: #${complaintId}`,
      message: `${category} in Train ${trainNumber}, Coach ${coach}, Seat ${seatNumber}. Next Station: ${nextStation}`,
      type: emergencyLevel === 'Critical SOS' ? 'SOS' : 'COMPLAINT_UPDATE',
      relatedComplaintId: complaintId
    });

    res.status(201).json({ success: true, complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Trigger One-Click Emergency SOS
// @route POST /api/complaints/sos
exports.triggerSOS = async (req, res) => {
  try {
    const {
      passengerName,
      passengerPhone,
      pnrNumber,
      trainNumber,
      coach,
      seatNumber,
      currentStation,
      nextStation,
      gpsLocation
    } = req.body;

    const complaintId = `SOS-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const availablePolice = await Police.findOne({
      assignedStation: (nextStation || 'NDLS').toUpperCase(),
      dutyStatus: 'on_duty'
    });

    const complaint = await Complaint.create({
      complaintId,
      passengerId: req.user ? req.user.id : null,
      passengerName: passengerName || (req.user ? req.user.name : 'Emergency Passenger'),
      passengerPhone: passengerPhone || (req.user ? req.user.phone : '+91 9119119110'),
      pnrNumber: pnrNumber || 'SOS-EMERGENCY',
      trainNumber: trainNumber || 'EMERGENCY-TRAIN',
      coach: coach || 'URGENT',
      seatNumber: seatNumber || 'SOS',
      currentStation: currentStation ? currentStation.toUpperCase() : 'ON-BOARD',
      nextStation: nextStation ? nextStation.toUpperCase() : 'NDLS',
      category: 'Security',
      description: '🚨 CRITICAL EMERGENCY SOS ACTIVATED BY PASSENGER. IMMEDIATE POLICE DISPATCH REQUIRED.',
      emergencyLevel: 'Critical SOS',
      status: 'Police Assigned',
      assignedPolice: availablePolice ? {
        policeId: availablePolice._id,
        officerName: availablePolice.name,
        officerBadge: availablePolice.badgeNumber,
        officerPhone: availablePolice.phone,
        assignedAt: new Date()
      } : {},
      timeline: [
        { status: 'Pending', title: '🚨 SOS Emergency Alert Triggered', timestamp: new Date() },
        { status: 'Police Assigned', title: 'RPF Rapid Action Alerted', timestamp: new Date() }
      ],
      gpsLocation: gpsLocation || { lat: 28.6139, lng: 77.2090 }
    });

    await Notification.create({
      recipientRole: 'police',
      title: `🚨 CRITICAL SOS ALERT: ${trainNumber} (${coach}/${seatNumber})`,
      message: `Emergency SOS triggered by ${passengerName}. Priority dispatch at ${nextStation}.`,
      type: 'SOS',
      relatedComplaintId: complaintId
    });

    res.status(201).json({ success: true, complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get All Complaints with Search & Filters
// @route GET /api/complaints
exports.getComplaints = async (req, res) => {
  try {
    const { search, priority, status, category, station, trainNumber } = req.query;

    let query = {};

    if (priority) query.emergencyLevel = priority;
    if (status) query.status = status;
    if (category) query.category = category;
    if (station) {
      query.$or = [{ nextStation: station.toUpperCase() }, { currentStation: station.toUpperCase() }];
    }
    if (trainNumber) query.trainNumber = trainNumber;

    if (search) {
      const searchRegex = new RegExp(search, 'i');
      query.$or = [
        { complaintId: searchRegex },
        { passengerName: searchRegex },
        { pnrNumber: searchRegex },
        { trainNumber: searchRegex },
        { description: searchRegex }
      ];
    }

    // Role specific restrictions
    if (req.user && req.user.role === 'passenger') {
      query.passengerId = req.user.id;
    } else if (req.user && req.user.role === 'police') {
      const policeProfile = await Police.findOne({ userId: req.user.id });
      if (policeProfile) {
        query.nextStation = policeProfile.assignedStation;
      }
    }

    const complaints = await Complaint.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: complaints.length, complaints });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get Single Complaint Details
// @route GET /api/complaints/:id
exports.getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({ complaintId: req.params.id });
    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }
    res.json({ success: true, complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Update Complaint Status
// @route PUT /api/complaints/:id/status
exports.updateComplaintStatus = async (req, res) => {
  try {
    const { status, notes, actionTaken } = req.body;
    const complaint = await Complaint.findOne({ complaintId: req.params.id });

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    complaint.status = status;
    complaint.timeline.push({
      status,
      title: `Status updated to '${status}'`,
      notes: notes || `Action taken by ${req.user ? req.user.name : 'Officer'}`,
      timestamp: new Date()
    });

    if (status === 'Resolved' || status === 'Closed') {
      complaint.resolutionDetails = {
        resolvedAt: new Date(),
        resolutionNotes: notes || 'Resolved by police officer.',
        actionTaken: actionTaken || 'Issue addressed on site.'
      };

      if (complaint.assignedPolice && complaint.assignedPolice.policeId) {
        await Police.findByIdAndUpdate(complaint.assignedPolice.policeId, {
          $inc: { resolvedCasesCount: 1, activeCasesCount: -1 }
        });
      }
    }

    await complaint.save();

    res.json({ success: true, complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
