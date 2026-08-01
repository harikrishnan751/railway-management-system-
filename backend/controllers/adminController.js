const User = require('../models/User');
const Complaint = require('../models/Complaint');
const Police = require('../models/Police');
const Station = require('../models/Station');
const AuditLog = require('../models/AuditLog');
const Settings = require('../models/Settings');

// @desc Get System-wide Admin Dashboard Metrics
// @route GET /api/admin/dashboard
exports.getAdminDashboard = async (req, res) => {
  try {
    const totalPassengers = await User.countDocuments({ role: 'passenger' });
    const totalPolice = await Police.countDocuments();
    const totalStations = await Station.countDocuments();
    const totalComplaints = await Complaint.countDocuments();
    const emergencyComplaints = await Complaint.countDocuments({ emergencyLevel: 'Critical SOS' });
    const resolvedComplaints = await Complaint.countDocuments({ status: { $in: ['Resolved', 'Closed'] } });
    const pendingComplaints = await Complaint.countDocuments({ status: 'Pending' });

    const recentComplaints = await Complaint.find().sort({ createdAt: -1 }).limit(10);
    const recentAuditLogs = await AuditLog.find().sort({ createdAt: -1 }).limit(10);

    res.json({
      success: true,
      metrics: {
        totalPassengers,
        totalPolice,
        totalStations,
        totalComplaints,
        emergencyComplaints,
        resolvedComplaints,
        pendingComplaints,
        activePoliceCount: await Police.countDocuments({ dutyStatus: 'on_duty' })
      },
      recentComplaints,
      recentAuditLogs
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get System Settings
// @route GET /api/admin/settings
exports.getSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }
    res.json({ success: true, settings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Update System Settings
// @route PUT /api/admin/settings
exports.updateSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings(req.body);
    } else {
      Object.assign(settings, req.body);
    }
    await settings.save();
    res.json({ success: true, settings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
