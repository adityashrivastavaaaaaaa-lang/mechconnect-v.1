const express = require('express');
const router = express.Router();
const Service = require('../models/Service');

// Get all services
router.get('/', async (req, res) => {
    try {
        const services = await Service.find({ isActive: true });
        res.json(services);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Update pricing (Admin)
router.patch('/:id/price', async (req, res) => {
    try {
        const { price } = req.body;
        const service = await Service.findByIdAndUpdate(req.params.id, { 'price.base': price }, { new: true });
        res.json(service);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
