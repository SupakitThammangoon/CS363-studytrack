// route(task) -> จัดการ API path ของ task
const express = require('express');
const router = express.Router();
const {
  sendInvitation,
  getMyInvitations,
  acceptInvitation,
  rejectInvitation,
} = require('../controllers/invitationController');

// เรียกใช้ middleware
const { protect } = require('../middleware/authMiddleware');

// protect -> ต้อง login ก่อนถึงจะเรียกใช้ API ได้
router.use(protect); 

router.route('/')
  .post(sendInvitation)
  .get(getMyInvitations);

router.put('/:id/accept', acceptInvitation);
router.put('/:id/reject', rejectInvitation);

module.exports = router;