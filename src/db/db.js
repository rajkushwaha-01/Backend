const mongoose = require('mongoose')


async function connectDB() {
    await mongoose.connect(process.env.Mongoose_URI)
    console.log('DB is connected');
    
}

module.exports = connectDB;