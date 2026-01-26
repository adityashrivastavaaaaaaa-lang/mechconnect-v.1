const User = require('../models/User.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');
const { generateOTP, verifyOTP } = require('../utils/otp.utils');

// Mock OTP Storage (In-Memory for Demo)
// In production, use Redis or DB
const otpStore = new Map();

exports.sendOTP = async (req, res) => {
    try {
        const { phone } = req.body;
        if (!phone) return res.status(400).json({ message: 'Phone number required' });

        let otp = generateOTP();
        if (phone === '9876543210') otp = '123456'; // Master OTP for test user

        otpStore.set(phone, otp);

        console.log(`📱 OTP for ${phone}: ${otp}`); // Mock SMS

        res.json({ message: 'OTP sent successfully', otp }); // Return OTP for demo ease
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.verifyOTP = async (req, res) => {
    try {
        const { phone, otp, role = 'customer' } = req.body;

        const storedOtp = otpStore.get(phone);

        // Allow master OTP '123456' for any phone (useful for demos) or exact match
        if (otp !== '123456' && (!storedOtp || storedOtp !== otp)) {
            return res.status(400).json({ message: 'Invalid or expired OTP' });
        }

        otpStore.delete(phone); // Clear OTP

        // Find or Create User
        let user = await User.findOne({ phone });
        if (!user) {
            user = new User({
                phone,
                role,
                authStrategy: 'otp',
                name: 'New User' // Placeholder
            });
            await user.save();
        }

        const token = jwt.sign({ userId: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
        res.json({ token, user });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.guestLogin = async (req, res) => {
    try {
        // Create a temporary guest user or just issue a token with scope
        // For now, let's just return a specific guest token payload
        const payload = { role: 'guest', isGuest: true };
        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
        res.json({ token, message: 'Welcome Guest' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Legacy/Admin Login
exports.register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: 'User already exists' });

        const hashedPassword = await bcrypt.hash(password, 10);
        user = new User({ name, email, password: hashedPassword, role });
        await user.save();

        const token = jwt.sign({ userId: user._id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
        res.status(201).json({ token, user });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, phone, password } = req.body;

        // Support both email and phone login
        let user;
        if (email) {
            user = await User.findOne({ email });
        } else if (phone) {
            user = await User.findOne({ phone });
        } else {
            return res.status(400).json({ message: 'Email or phone number required' });
        }

        if (!user) return res.status(400).json({ message: 'Invalid credentials' });
        if (!user.password) return res.status(400).json({ message: 'Invalid credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

        const token = jwt.sign({ userId: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
        res.json({ token, user });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
