const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  complaintId: { type: String, required: true, unique: true }, // e.g. RC-2026-8942
  passengerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  passengerName: { type: String, required: true },
  passengerPhone: { type: String, required: true },
  pnrNumber: { type: String, required: true },
  trainNumber: { type: String, required: true },
  coach: { type: String, required: true }, // e.g. B4
  seatNumber: { type: String, required: true }, // e.g. 32
  currentStation: { type: String, uppercase: true },
  nextStation: { type: String, required: true, uppercase: true },
  category: {
    type: String,
    required: true,
    enum: [
      'Theft',
      'Harassment',
      'Medical Emergency',
      'Fire',
      'Cleanliness',
      'Food Issue',
      'Water Issue',
      'Electrical Problem',
      'Security',
      'Lost Item',
      'Suspicious Activity',
      'Others'
    ]
  },
  description: { type: String, required: true },
  imageUrl: { type: String },
  emergencyLevel: {
    type: String,
    enum: ['Normal', 'High', 'Critical SOS'],
    default: 'Normal'
  },
  status: {
    type: String,
    enum: ['Pending', 'Police Assigned', 'Police On the Way', 'Resolved', 'Closed'],
    default: 'Pending'
  },
  assignedPolice: {
    policeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Police' },
    officerName: { type: String },
    officerBadge: { type: String },
    officerPhone: { type: String },
    assignedAt: { type: Date }
  },
  resolutionDetails: {
    resolvedAt: { type: Date },
    resolutionNotes: { type: String },
    actionTaken: { type: String }
  },
  timeline: [{
    status: { type: String },
    title: { type: String },
    timestamp: { type: Date, default: Date.now },
    notes: { type: String }
  }],
  gpsLocation: {
    lat: { type: Number },
    lng: { type: Number }
  }
}, { timestamps: true });

module.exports = mongoose.model('Complaint', complaintSchema);
