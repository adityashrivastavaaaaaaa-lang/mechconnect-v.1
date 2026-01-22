const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    customerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    partnerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    bikeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Bike' },
    serviceType: { type: String, required: true }, // e.g., 'Towing', 'Flat Tyre', 'General Service'

    status: {
        type: String,
        enum: ['PENDING', 'ASSIGNED', 'EN_ROUTE', 'ARRIVED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'FAILED'],
        default: 'PENDING'
    },

    jobType: { type: String, enum: ['SOS', 'SCHEDULED'], default: 'SOS' },

    location: {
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

    costBreakdown: {
        labor: { type: Number, default: 0 },
        parts: { type: Number, default: 0 },
        fileCharges: { type: Number, default: 0 },
        total: { type: Number, default: 0 }
    },

    paymentDetails: {
        status: { type: String, enum: ['PENDING', 'PAID', 'FAILED'], default: 'PENDING' },
        method: { type: String, enum: ['CASH', 'ONLINE', 'WALLET'], default: 'CASH' }
    },

    timeline: [{
        status: String,
        timestamp: { type: Date, default: Date.now }
    }],
    notes: String
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);
