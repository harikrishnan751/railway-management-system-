const express = require('express');
const router = express.Router();
const { getAdminDashboard, getSettings, updateSettings } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/dashboard', protect, authorize('admin'), getAdminDashboard);
router.get('/settings', protect, getSettings);
router.put('/settings', protect, authorize('admin'), updateSettings);

module.exports = router;
