import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

export const connectUsingMongoose = async () => {
    const url = process.env.MONGO_URI;
    if (!url) {
        throw new Error('MONGO_URI is not set. Add it to the backend .env file.');
    }

    await mongoose.connect(url);
    console.log("Mongodb using mongoose is connected");
};