const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: ['EMERGENCY', 'PERIODIC', 'REPAIR', 'CLEANING'],
        required: true
    },
    description: String,
    price: {
        base: Number, // In INR
        currency: { type: String, default: 'INR' },
        isDynamic: { type: Boolean, default: false } // For surge pricing
    },
    estimatedDuration: Number, // in minutes
    icon: String, // Icon identifier for frontend
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);
