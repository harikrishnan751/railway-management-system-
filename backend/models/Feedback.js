const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  complaintId: { type: String, required: true },
  passengerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  overallExperience: { type: Number, min: 1, max: 5, required: true },
  cleanliness: { type: Number, min: 1, max: 5, required: true },
  security: { type: Number, min: 1, max: 5, required: true },
  foodQuality: { type: Number, min: 1, max: 5, required: true },
  washroom: { type: Number, min: 1, max: 5, required: true },
  staffBehaviour: { type: Number, min: 1, max: 5, required: true },
  policeResponse: { type: Number, min: 1, max: 5, required: true },
  trainMaintenance: { type: Number, min: 1, max: 5, required: true },
  comments: { type: String },
  isAnonymous: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Feedback', feedbackSchema);
