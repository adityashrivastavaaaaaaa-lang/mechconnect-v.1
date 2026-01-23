const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

const users = [
    {
        name: 'Super Admin',
        phone: '9999999999',
        password: 'adminpassword', // Will be hashed
        role: 'admin'
    },
    {
        name: 'Demo Partner',
        phone: '8888888888',
        password: 'partnerpassword', // Will be hashed
        role: 'partner',
        isAvailable: true,
        isVerified: true,
        serviceTypes: ['Flat Tyre Fix', 'Battery Jumpstart', 'Towing Service'],
        location: {
            lat: 12.9716,
            lng: 77.5946,
            address: 'Bangalore Central'
        }
    },
    {
        name: 'John Doe',
        phone: '7777777777',
        password: 'customerpassword', // Will be hashed
        role: 'customer'
    }
];

const seedUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mechconnect');
        console.log('✅ Connected to DB');

        // Check if users already exist to avoid duplicates or overwriting if not intended
        // But for a seed script requested to get credentials, resetting or ensuring they exist is good.
        // I will upsert or delete/create. Let's delete for clean slate on these specific test numbers.

        await User.deleteMany({ phone: { $in: ['9999999999', '8888888888', '7777777777'] } });
        console.log('🗑 Cleared Data for test users');

        const salt = await bcrypt.genSalt(10);

        const hashedUsers = await Promise.all(users.map(async (user) => {
            const hashedPassword = await bcrypt.hash(user.password, salt);
            return { ...user, password: hashedPassword };
        }));

        await User.insertMany(hashedUsers);
        console.log('✅ Seeded Users');

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedUsers();
