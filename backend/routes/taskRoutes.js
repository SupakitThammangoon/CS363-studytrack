// route(task) -> จัดการ API path ของ task
const express = require('express');
const router = express.Router();
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

// เรียกใช้ middleware
const { protect } = require('../middleware/authMiddleware');

// protect -> ต้อง login ก่อนถึงจะเรียกใช้ API ได้
router.use(protect);

router.route('/').get(getTasks).post(createTask);
router.route('/:id').put(updateTask).delete(deleteTask);

module.exports = router;