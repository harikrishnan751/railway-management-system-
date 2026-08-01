const Station = require('../models/Station');
const Complaint = require('../models/Complaint');
const Police = require('../models/Police');

// @desc Get Station Master Dashboard
// @route GET /api/station/dashboard
exports.getStationDashboard = async (req, res) => {
  try {
    const stationCode = req.query.station || req.user?.stationCode || 'NDLS';
    const station = await Station.findOne({ code: stationCode.toUpperCase() });

    const complaints = await Complaint.find({
      $or: [{ nextStation: stationCode.toUpperCase() }, { currentStation: stationCode.toUpperCase() }]
    }).sort({ createdAt: -1 });

    const policeStaff = await Police.find({ assignedStation: stationCode.toUpperCase() });

    const pendingCount = complaints.filter(c => c.status === 'Pending').length;
    const assignedCount = complaints.filter(c => ['Police Assigned', 'Police On the Way'].includes(c.status)).length;
    const resolvedCount = complaints.filter(c => ['Resolved', 'Closed'].includes(c.status)).length;

    res.json({
      success: true,
      station: station || { code: stationCode, name: `${stationCode} Station` },
      stats: {
        totalComplaints: complaints.length,
        pendingCount,
        assignedCount,
        resolvedCount,
        staffCount: policeStaff.length
      },
      recentComplaints: complaints.slice(0, 10),
      policeStaff
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get All Stations
// @route GET /api/station/all
exports.getAllStations = async (req, res) => {
  try {
    const stations = await Station.find().sort({ name: 1 });
    res.json({ success: true, count: stations.length, stations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
