const mongoose = require('mongoose');
const { db_username, db_password } = require('./config');

// Your connection URI remains the same
// const mongoURI = "mongodb://localhost:27017/inotebook?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+1.8.0"
// const mongoURI = `mongodb+srv://${process.env.db_username}:${process.env.db_password}@cluster0.pv6yi5w.mongodb.net/?appName=Cluster0`
const mongoURI = `mongodb+srv://${db_username}:${db_password}@vibecouture.ajyyolz.mongodb.net/?appName=VibeCouture`
const dbName = "VibeCulture"

const connectToMongo = async () => {
    try {
        // --- CHANGE IS HERE: Remove the options object ---
        await mongoose.connect(mongoURI, {
            dbName: dbName,
        });

        console.log("connected to mongo successfully");
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        // It's good practice to exit the process if the DB connection fails
        process.exit(1);
    }
}

module.exports = connectToMongo;