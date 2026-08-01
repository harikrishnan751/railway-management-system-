const express = require('express');
const router = express.Router();
const { getStationDashboard, getAllStations } = require('../controllers/stationController');
const { protect } = require('../middleware/authMiddleware');

router.get('/dashboard', protect, getStationDashboard);
router.get('/all', getAllStations);

module.exports = router;
