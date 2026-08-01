const express = require('express');
const router = express.Router();
const { getPoliceDashboard, acceptCase, updateDutyStatus } = require('../controllers/policeController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/dashboard', protect, getPoliceDashboard);
router.put('/accept/:id', protect, authorize('police', 'admin'), acceptCase);
router.put('/duty-status', protect, authorize('police', 'admin'), updateDutyStatus);

module.exports = router;
