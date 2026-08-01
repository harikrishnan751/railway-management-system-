const mongoose = require('mongoose');

const policeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  badgeNumber: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  assignedStation: { type: String, required: true, uppercase: true }, // e.g. NDLS
  rank: { type: String, default: 'Constable' }, // Inspector, Sub-Inspector, Constable
  dutyStatus: {
    type: String,
    enum: ['on_duty', 'off_duty', 'en_route', 'on_break'],
    default: 'on_duty'
  },
  activeCasesCount: { type: Number, default: 0 },
  resolvedCasesCount: { type: Number, default: 0 },
  location: {
    lat: { type: Number, default: 28.6139 },
    lng: { type: Number, default: 77.2090 },
    lastUpdated: { type: Date, default: Date.now }
  }
}, { timestamps: true });

module.exports = mongoose.model('Police', policeSchema);
