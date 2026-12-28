import mongoose from 'mongoose';

const connectDB = async () => {
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(error.message);
        //Database doesn't answer, so stopping the app
        process.exit(1);
    }
};

export default connectDB;