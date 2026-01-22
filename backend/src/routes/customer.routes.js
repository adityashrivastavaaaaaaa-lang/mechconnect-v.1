const express = require('express');
const router = express.Router();
const Service = require('../models/Service.model');

// Get all services
router.get('/', async (req, res) => {
    try {
        const services = await Service.find({ isActive: true });
        res.json(services);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

const Bike = require('../models/Bike.model');
const authMiddleware = require('../middlewares/auth.middleware');

router.post('/vehicle', authMiddleware, async (req, res) => {
    try {
        const bike = new Bike({ ...req.body, userId: req.user.userId });
        await bike.save();
        res.status(201).json(bike);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
