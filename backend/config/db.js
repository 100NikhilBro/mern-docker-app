const dotenv = require('dotenv');
dotenv.config();

const mongoose = require('mongoose');

const dbConnect = async() => {
    try {
        mongoose.connect(process.env.DATABASE_URL);
        console.log("Successfully Connected");
    } catch (e) {
        throw new Error(`Failed to Connect ${e}`);
    }
}

module.exports = dbConnect;