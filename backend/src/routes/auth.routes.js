const express = require('express');
const router = express.Router();
const { register, login, sendOTP, verifyOTP, guestLogin } = require('../controllers/auth.controller');

router.post('/register', register);
router.post('/login', login);
router.post('/otp/send', sendOTP);
router.post('/otp/verify', verifyOTP);
router.post('/guest', guestLogin);

module.exports = router;
