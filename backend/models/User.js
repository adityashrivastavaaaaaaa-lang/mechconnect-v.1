const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['customer', 'partner', 'admin'],
        default: 'customer'
    },
    location: {
        lat: Number,
        lng: Number,
        address: String
    },
    // Customer specific
    vehicles: [{
        make: String,
        model: String,
        year: Number,
        plate: String
    }],
    // Partner specific
    isAvailable: {
        type: Boolean,
        default: false
    },
    serviceTypes: [String], // e.g., ['Towing', 'Mechanic']
    rating: {
        type: Number,
        default: 5.0
    },
    isVerified: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
