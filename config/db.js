const config = require('./config');
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(config?.mongoUri);
        console.log('Connected to DB:',conn.connection.host);
    } catch (error) {
        console.log('Error while connecting to DB:', error?.message);
        process.exit(1);
    }
};

module.exports = connectDB;
