const dotenv = require('dotenv');
const path = require('path');

// Load environment variables from correct path
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

module.exports = {
    PORT: process.env.PORT || 5001,
    MONGO_URI: process.env.MONGO_URI || 'mongodb+srv://mechconnect:Nicehome1729@cluster0.ta8j7hk.mongodb.net/mechconnect?retryWrites=true&w=majority&appName=Cluster0',
    JWT_SECRET: process.env.JWT_SECRET || 'supersecretkeymechconnect2024',
    FRONTEND_URL: process.env.FRONTEND_URL || 'https://mechconnect-v-1.vercel.app',
    NODE_ENV: process.env.NODE_ENV || 'development'
};
