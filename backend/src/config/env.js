const dotenv = require('dotenv');
const path = require('path');

// Load environment variables from correct path
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

module.exports = {
    PORT: process.env.PORT || 5001,
    MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017/mechconnect',
    JWT_SECRET: process.env.JWT_SECRET || 'supersecretkeymechconnect2024',
    FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:5173',
    NODE_ENV: process.env.NODE_ENV || 'development'
};
