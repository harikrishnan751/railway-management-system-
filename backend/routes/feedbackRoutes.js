const express = require('express');
const router = express.Router();
const { submitFeedback, getFeedbackSummary } = require('../controllers/feedbackController');

router.post('/', submitFeedback);
router.get('/summary', getFeedbackSummary);

module.exports = router;
