const Pricing = require('../models/Pricing.model');

exports.calculatePrice = async (serviceName, distanceKm, bikeType, userPlan) => {
    let pricing = await Pricing.findOne({ serviceName });

    // Default fallback if pricing not set in DB
    if (!pricing) {
        pricing = { basePrice: 199, pricePerKm: 10, isSurgeActive: false, surgeMultiplier: 1, evSurcharge: 50, premiumSurcharge: 150 };
    }

    let total = pricing.basePrice + (distanceKm * pricing.pricePerKm);

    // Apply Surge
    if (pricing.isSurgeActive) {
        total *= pricing.surgeMultiplier;
    }

    // Apply Bike Type Surcharges
    if (bikeType === 'EV') total += pricing.evSurcharge;
    if (bikeType === 'PREMIUM') total += pricing.premiumSurcharge;

    // Apply Subscription Discounts
    if (userPlan === 'PRO') total *= 0.90; // 10% off
    if (userPlan === 'ELITE') total *= 0.80; // 20% off

    return {
        finalPrice: Math.round(total),
        breakdown: {
            base: pricing.basePrice,
            distanceCharge: Math.round(distanceKm * pricing.pricePerKm),
            surge: pricing.isSurgeActive ? pricing.surgeMultiplier : 1,
            extras: (bikeType === 'EV' ? pricing.evSurcharge : 0) + (bikeType === 'PREMIUM' ? pricing.premiumSurcharge : 0)
        }
    };
};
