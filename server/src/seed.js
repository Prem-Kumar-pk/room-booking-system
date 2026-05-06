const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const mongoose = require('mongoose');
const Room = require('./models/Room');

const rooms = [
    { name: 'Conference Room A', description: 'Spacious conference room with projector and whiteboard', capacity: 10, price: 100, isAvailable: true },
    { name: 'Executive Suite', description: 'Premium executive meeting room with panoramic views', capacity: 6, price: 200, isAvailable: true },
    { name: 'Training Room B', description: 'Large training room with individual workstations', capacity: 20, price: 150, isAvailable: true },
    { name: 'Boardroom', description: 'Formal boardroom for executive meetings', capacity: 15, price: 250, isAvailable: true },
    { name: 'Creative Studio', description: 'Open creative space with flexible seating', capacity: 8, price: 80, isAvailable: true },
];

const seedRooms = async () => {
    try {
        console.log('MONGO_URI:', process.env.MONGO_URI);
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected');

        await Room.deleteMany({});
        console.log('Existing rooms cleared');

        await Room.insertMany(rooms);
        console.log('✅ Rooms seeded successfully');

        process.exit(0);
    } catch (error) {
        console.error('Seed error:', error.message);
        process.exit(1);
    }
};

seedRooms();