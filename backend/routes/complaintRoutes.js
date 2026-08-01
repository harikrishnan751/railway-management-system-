const express = require('express');
const router = express.Router();
const {
  createComplaint,
  triggerSOS,
  getComplaints,
  getComplaintById,
  updateComplaintStatus
} = require('../controllers/complaintController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.post('/', upload.single('image'), createComplaint);
router.post('/sos', triggerSOS);
router.get('/', getComplaints);
router.get('/:id', getComplaintById);
router.put('/:id/status', protect, updateComplaintStatus);

module.exports = router;
