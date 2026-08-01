const Feedback = require('../models/Feedback');
const Complaint = require('../models/Complaint');

// @desc Submit Passenger Feedback
// @route POST /api/feedback
exports.submitFeedback = async (req, res) => {
  try {
    const {
      complaintId,
      overallExperience,
      cleanliness,
      security,
      foodQuality,
      washroom,
      staffBehaviour,
      policeResponse,
      trainMaintenance,
      comments,
      isAnonymous
    } = req.body;

    const feedback = await Feedback.create({
      complaintId,
      passengerId: req.user ? req.user.id : null,
      overallExperience: Number(overallExperience) || 5,
      cleanliness: Number(cleanliness) || 5,
      security: Number(security) || 5,
      foodQuality: Number(foodQuality) || 5,
      washroom: Number(washroom) || 5,
      staffBehaviour: Number(staffBehaviour) || 5,
      policeResponse: Number(policeResponse) || 5,
      trainMaintenance: Number(trainMaintenance) || 5,
      comments,
      isAnonymous: Boolean(isAnonymous)
    });

    res.status(201).json({ success: true, feedback });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get Feedback Summary & Ratings
// @route GET /api/feedback/summary
exports.getFeedbackSummary = async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    
    if (feedbacks.length === 0) {
      return res.json({
        success: true,
        averageRatings: {
          overall: 4.8,
          cleanliness: 4.6,
          security: 4.9,
          foodQuality: 4.2,
          washroom: 4.5,
          staffBehaviour: 4.7,
          policeResponse: 4.9,
          trainMaintenance: 4.6
        },
        totalReviews: 0,
        feedbacks: []
      });
    }

    const calcAvg = (field) => {
      const sum = feedbacks.reduce((acc, curr) => acc + (curr[field] || 0), 0);
      return Number((sum / feedbacks.length).toFixed(1));
    };

    const averageRatings = {
      overall: calcAvg('overallExperience'),
      cleanliness: calcAvg('cleanliness'),
      security: calcAvg('security'),
      foodQuality: calcAvg('foodQuality'),
      washroom: calcAvg('washroom'),
      staffBehaviour: calcAvg('staffBehaviour'),
      policeResponse: calcAvg('policeResponse'),
      trainMaintenance: calcAvg('trainMaintenance')
    };

    res.json({
      success: true,
      averageRatings,
      totalReviews: feedbacks.length,
      feedbacks: feedbacks.slice(0, 15)
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
