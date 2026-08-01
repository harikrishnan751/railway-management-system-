const mongoose = require('mongoose');

const trainSchema = new mongoose.Schema({
  trainNumber: { type: String, required: true, unique: true },
  trainName: { type: String, required: true },
  startStation: { type: String, required: true, uppercase: true },
  endStation: { type: String, required: true, uppercase: true },
  stationsOnRoute: [{
    stationCode: { type: String, uppercase: true },
    stationName: { type: String },
    arrivalTime: { type: String },
    departureTime: { type: String },
    sequenceOrder: { type: Number }
  }],
  status: { type: String, enum: ['on_time', 'delayed', 'cancelled'], default: 'on_time' }
}, { timestamps: true });

module.exports = mongoose.model('Train', trainSchema);
