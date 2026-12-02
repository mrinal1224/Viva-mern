import mongoose from 'mongoose';

const DB_Name = process.env.DB_NAME;

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI
        const connectionInstance = await mongoose.connect(`${uri}/${DB_Name}`);
        console.log(`MongoDB connected: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);
    }
};

export default connectDB;