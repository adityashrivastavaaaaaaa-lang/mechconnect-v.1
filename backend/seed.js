const mongoose = require('mongoose');
const Service = require('./models/Service');
const dotenv = require('dotenv');

dotenv.config();

const services = [
    // Emergency
    { name: 'Flat Tyre Fix', category: 'EMERGENCY', price: { base: 299 }, icon: 'MapPin', description: 'Puncture repair at your location' },
    { name: 'Battery Jumpstart', category: 'EMERGENCY', price: { base: 499 }, icon: 'Battery', description: 'Instant jumpstart for dead batteries' },
    { name: 'Towing Service', category: 'EMERGENCY', price: { base: 999 }, icon: 'Truck', description: 'Towing to nearest garage (up to 5km)' },
    { name: 'Fuel Delivery', category: 'EMERGENCY', price: { base: 199 }, icon: 'Fuel', description: '5 Litres Petrol/Diesel delivered (Fuel cost extra)' },

    // Periodic
    { name: 'General Service (Bikes < 150cc)', category: 'PERIODIC', price: { base: 699 }, icon: 'Wrench', description: 'Oil change, filter clean, brake check, wash' },
    { name: 'General Service (Bikes > 150cc)', category: 'PERIODIC', price: { base: 999 }, icon: 'Wrench', description: 'Premium oil, detailed inspection, wash' },
    { name: 'Brake Pad Replacement', category: 'REPAIR', price: { base: 349 }, icon: 'Disc', description: 'Front/Rear pad replacement (Part cost extra)' },
    { name: 'Chain Lube & Tighten', category: 'REPAIR', price: { base: 149 }, icon: 'Link', description: 'Professional chain maintenance' },
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mechconnect');
        console.log('✅ Connected to DB');

        await Service.deleteMany({});
        console.log('🗑 Cleared Services');

        await Service.insertMany(services);
        console.log('✅ Seeded Services');

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedDB();
