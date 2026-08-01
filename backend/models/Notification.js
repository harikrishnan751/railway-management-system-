const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  recipientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  recipientRole: { type: String, enum: ['passenger', 'police', 'station_master', 'admin', 'all'] },
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, enum: ['SOS', 'COMPLAINT_UPDATE', 'POLICE_DISPATCH', 'SYSTEM'], default: 'SYSTEM' },
  relatedComplaintId: { type: String },
  isRead: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
