const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    customerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    partnerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    serviceType: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['PENDING', 'ACCEPTED', 'EN_ROUTE', 'ARRIVED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'PAID'],
        default: 'PENDING'
    },
    locationOrigin: {
        lat: Number,
        lng: Number,
        address: String
    },
    vehicleSnapshot: {
        make: String,
        model: String,
        year: Number,
        plate: String
    },
    price: {
        base: Number,
        extras: Number,
        total: Number,
        currency: { type: String, default: 'INR' }
    },
    timeline: [{
        status: String,
        timestamp: { type: Date, default: Date.now }
    }],
    notes: String
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);
