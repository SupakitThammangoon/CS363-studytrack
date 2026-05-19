// route(board) -> จัดการ API path ของ board
const express = require('express');
const router = express.Router();
const {
  getBoards,
  createBoard,
  updateBoard,
  deleteBoard,
  addMember,
} = require('../controllers/boardController');

// เรียกใช้ middleware
const { protect } = require('../middleware/authMiddleware');

// protect -> ต้อง login ก่อนถึงจะเรียกใช้ API ได้
router.use(protect);

router.route('/').get(getBoards).post(createBoard);
router.route('/:id').put(updateBoard).delete(deleteBoard);
router.post('/:id/members', addMember);

module.exports = router;