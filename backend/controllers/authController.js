// controller(auth) -> register, login, create JWT, getMe
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// สร้าง jwt token โดยใช้ id ของ user
// ใช้คู่กับ middleware (JWT_SECRET)
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d', // หมดอายุภายใน 30 วัน
  });
};

// สมัครสมาชิก
const registerUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'กรุณากรอกข้อมูลให้ครบ' });
    }

    // เช็คว่ามี user นี้อยู่แล้วมั้ย
    const userExists = await User.findOne({ username });
    if (userExists) {
      return res.status(400).json({ message: 'ชื่อผู้ใช้นี้มีในระบบแล้ว' });
    }

    // สร้าง user ใหม่
    const user = await User.create({
      username,
      password,
      name: username,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        username: user.username,
        name: user.name,
        token: generateToken(user._id),
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// login 
const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        username: user.username,
        name: user.name,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ดูข้อมูล user ปัจจุบัน
const getMe = async (req, res) => {
  res.json(req.user);
};

module.exports = { registerUser, loginUser, getMe };