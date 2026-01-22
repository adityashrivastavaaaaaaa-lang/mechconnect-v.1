const mongoose = require('mongoose');

const bikeSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
        type: String,
        enum: ['ICE', 'EV', 'PREMIUM'],
        required: true
    },
    make: String,
    model: String,
    year: Number,
    mileage: Number,
    plate: String,
    chassisNumber: String, // Secure verification field

    // EV Specifics
    batteryCapacity: String,
    connectorType: String
}, { timestamps: true });

module.exports = mongoose.model('Bike', bikeSchema);
