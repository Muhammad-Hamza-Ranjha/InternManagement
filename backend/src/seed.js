require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const seedUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        // Clear existing users
        await User.deleteMany({});

        const admin = new User({
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'admin123', // Will be hashed by pre-save hook
            role: 'admin',
            isApproved: true
        });

        const intern = new User({
            name: 'John Intern',
            email: 'intern@example.com',
            password: 'intern123',
            role: 'intern',
            isApproved: true
        });

        await admin.save();
        await intern.save();

        console.log('-----------------------------------');
        console.log('Users Seeded Successfully!');
        console.log('Admin: admin@example.com / admin123');
        console.log('Intern: intern@example.com / intern123');
        console.log('-----------------------------------');

        process.exit();
    } catch (error) {
        console.error('Error seeding users:', error);
        process.exit(1);
    }
};

seedUsers();
