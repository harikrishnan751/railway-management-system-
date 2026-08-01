const mongoose = require('mongoose');

const stationSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, uppercase: true }, // e.g. NDLS
  name: { type: String, required: true },
  division: { type: String, required: true }, // e.g. Delhi Division
  zone: { type: String, required: true }, // e.g. Northern Railway (NR)
  state: { type: String },
  stationMasterName: { type: String },
  contactPhone: { type: String },
  rpfOutpost: {
    inchargeName: { type: String },
    phone: { type: String },
    activePersonnel: { type: Number, default: 8 }
  },
  location: {
    lat: { type: Number },
    lng: { type: Number }
  }
}, { timestamps: true });

module.exports = mongoose.model('Station', stationSchema);
