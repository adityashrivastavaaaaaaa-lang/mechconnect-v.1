const pricingService = require('../services/pricing.service');
const Pricing = require('../models/Pricing.model');

exports.estimatePrice = async (req, res) => {
    try {
        const { serviceName, distanceKm, bikeType } = req.body;
        // Mock user plan for now, or get from req.user
        const price = await pricingService.calculatePrice(serviceName, distanceKm, bikeType, 'BASIC');
        res.json(price);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updatePricingConfig = async (req, res) => {
    try {
        // Validation logic here
        const updated = await Pricing.findOneAndUpdate({ serviceName: req.body.serviceName }, req.body, { new: true, upsert: true });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
