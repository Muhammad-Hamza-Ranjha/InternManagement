require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Connect to MongoDB
const connectDB = async () => {
    try {
        if (!MONGO_URI) {
            throw new Error("MONGO_URI is not defined in .env file");
        }
        // Check if password placeholder is still present
        if (MONGO_URI.includes("<db_password>")) {
            console.warn("WARNING: MongoDB URI contains '<db_password>'. Please replace it with your actual password in backend/.env");
        }

        await mongoose.connect(MONGO_URI);
        console.log('MongoDB Connected');
    } catch (err) {
        console.error('Database connection error:', err.message);
        // process.exit(1); // Keep server running to allow editing .env without restart crashes loop
    }
};

// Start Server
// Start Server
connectDB().then(() => {
    const server = app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });

    server.on('error', (e) => {
        if (e.code === 'EADDRINUSE') {
            console.log('Address in use, retrying...');
            setTimeout(() => {
                server.close();
                server.listen(PORT + 1, () => {
                    console.log(`Server running on port ${PORT + 1}`);
                });
            }, 1000);
        } else {
            console.error('Server error:', e);
        }
    });
});
