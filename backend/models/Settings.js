const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  systemName: { type: String, default: 'RailSafe AI Portal' },
  emergencyHotline: { type: String, default: '139' },
  rpfHelpline: { type: String, default: '182' },
  enableAutoDispatch: { type: Boolean, default: true },
  enableSmsAlerts: { type: Boolean, default: true },
  enableEmailAlerts: { type: Boolean, default: true },
  aiChatbotActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Settings', settingsSchema);
