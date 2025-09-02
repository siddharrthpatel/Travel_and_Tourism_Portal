const mongoose = require('mongoose');
const Booking = require('./models/Booking');
const User = require('./models/User');
const Package = require('./models/Package');
require('dotenv').config({ path: './config.env' });

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/incredible_india', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected successfully'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Sample data
const sampleUsers = [
    {
        name: 'Nisha',
        email: 'nisha@example.com',
        phone: '+91 98765 43210',
        password: 'password123'
    },
    {
        name: 'Anushika Agarwal',
        email: 'anushika@example.com',
        phone: '+91 98765 43211',
        password: 'password123'
    },
    {
        name: 'Arun Shah',
        email: 'arun@example.com',
        phone: '+91 98765 43212',
        password: 'password123'
    }
];

const samplePackages = [
    {
        name: 'Golden Triangle Tour',
        description: 'Explore Delhi, Agra, and Jaipur',
        price: 25000,
        duration: '5 days',
        category: 'Cultural'
    },
    {
        name: 'Kerala Backwaters',
        description: 'Experience the serene backwaters of Kerala',
        price: 35000,
        duration: '7 days',
        category: 'Nature'
    },
    {
        name: 'Spiritual Journey',
        description: 'Visit sacred sites across India',
        price: 20000,
        duration: '4 days',
        category: 'Spiritual'
    }
];

const sampleBookings = [
    {
        bookingNumber: 'BK001',
        participants: [
            {
                name: 'John Doe',
                age: 30,
                gender: 'male',
                passportNumber: 'A12345678'
            }
        ],
        travelDates: {
            startDate: new Date('2024-03-15'),
            endDate: new Date('2024-03-20')
        },
        pricing: {
            basePrice: 25000,
            discount: 0,
            taxes: 2500,
            totalAmount: 27500,
            currency: 'INR'
        },
        payment: {
            method: 'credit_card',
            status: 'completed',
            transactionId: 'TXN001',
            paymentDate: new Date('2024-02-15'),
            amount: 27500
        },
        status: 'pending'
    },
    {
        bookingNumber: 'BK002',
        participants: [
            {
                name: 'Jane Smith',
                age: 28,
                gender: 'female',
                passportNumber: 'B87654321'
            }
        ],
        travelDates: {
            startDate: new Date('2024-04-10'),
            endDate: new Date('2024-04-17')
        },
        pricing: {
            basePrice: 35000,
            discount: 2000,
            taxes: 3300,
            totalAmount: 36300,
            currency: 'INR'
        },
        payment: {
            method: 'net_banking',
            status: 'completed',
            transactionId: 'TXN002',
            paymentDate: new Date('2024-03-10'),
            amount: 36300
        },
        status: 'confirmed'
    },
    {
        bookingNumber: 'BK003',
        participants: [
            {
                name: 'Mike Johnson',
                age: 35,
                gender: 'male',
                passportNumber: 'C11223344'
            }
        ],
        travelDates: {
            startDate: new Date('2024-05-20'),
            endDate: new Date('2024-05-24')
        },
        pricing: {
            basePrice: 20000,
            discount: 0,
            taxes: 2000,
            totalAmount: 22000,
            currency: 'INR'
        },
        payment: {
            method: 'upi',
            status: 'pending',
            transactionId: null,
            paymentDate: null,
            amount: 22000
        },
        status: 'pending'
    }
];

async function createSampleData() {
    try {
        console.log('🗑️ Clearing existing data...');
        await User.deleteMany({});
        await Package.deleteMany({});
        await Booking.deleteMany({});

        console.log('👥 Creating sample users...');
        const users = await User.create(sampleUsers);

        console.log('📦 Creating sample packages...');
        const packages = await Package.create(samplePackages);

        console.log('📅 Creating sample bookings...');
        const bookings = [];
        for (let i = 0; i < sampleBookings.length; i++) {
            const booking = new Booking({
                ...sampleBookings[i],
                user: users[i % users.length]._id,
                package: packages[i % packages.length]._id
            });
            bookings.push(await booking.save());
        }

        console.log('✅ Sample data created successfully!');
        console.log(`📊 Created ${users.length} users, ${packages.length} packages, and ${bookings.length} bookings`);
        
        // Display created data
        console.log('\n📋 Created Bookings:');
        for (const booking of bookings) {
            console.log(`- ${booking.bookingNumber}: ${booking.status} (₹${booking.pricing.totalAmount})`);
        }

    } catch (error) {
        console.error('❌ Error creating sample data:', error);
    } finally {
        mongoose.connection.close();
        console.log('🔌 Database connection closed');
    }
}

// Run the script
createSampleData();
