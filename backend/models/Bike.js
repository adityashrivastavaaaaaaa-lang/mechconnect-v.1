const mongoose = require('mongoose');

const bikeSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
        type: String,
        enum: ['ICE', 'EV', 'PREMIUM'],
        required: true
    },
    make: String, // e.g., Ather, Ola, Royal Enfield
    model: String,
    year: Number,
    plate: String,
    // EV Specifics
    batteryCapacity: String, // e.g., "3.7 kWh"
    connectorType: String // e.g., "CCS2"
}, { timestamps: true });

module.exports = mongoose.model('Bike', bikeSchema);
