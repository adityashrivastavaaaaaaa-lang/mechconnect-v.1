const mongoose = require('mongoose');

const pricingSchema = new mongoose.Schema({
    serviceName: { type: String, required: true, unique: true }, // e.g., "Flat Tyre"
    basePrice: { type: Number, required: true },
    pricePerKm: { type: Number, default: 0 },

    // Dynamic Multipliers
    isSurgeActive: { type: Boolean, default: false },
    surgeMultiplier: { type: Number, default: 1.0 }, // e.g., 1.5x during rain

    // Segment Surcharges
    evSurcharge: { type: Number, default: 0 }, // Special handling fee
    premiumSurcharge: { type: Number, default: 200 } // Luxury bike fee

}, { timestamps: true });

module.exports = mongoose.model('Pricing', pricingSchema);
