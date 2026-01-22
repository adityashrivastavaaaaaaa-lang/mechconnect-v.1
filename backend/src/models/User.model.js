const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        unique: true,
        sparse: true // Allow null/sparse unique index for social login users if they don't have phone initially
    },
    email: {
        type: String,
        unique: true,
        sparse: true
    },
    password: {
        type: String // Optional for OTP/Social users
    },
    role: {
        type: String,
        enum: ['customer', 'partner', 'admin'],
        default: 'customer'
    },
    // Auth Strategies
    authStrategy: { type: String, enum: ['local', 'otp', 'google', 'apple', 'guest'], default: 'local' },
    socialId: { type: String },

    // Partner Verification
    isVerified: { type: Boolean, default: false },
    kycDocuments: [{ type: String }], // URLs to S3/Local

    // Push Notifications
    pushToken: { type: String },

    location: {
        lat: Number,
        lng: Number,
        address: String
    },
    isAvailable: { type: Boolean, default: false },
    rating: { type: Number, default: 5.0 }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
