import mongoose from "mongoose";

const connectDb = async () => {
    try {
        const connectionInstance = await mongoose.connect(
            `${process.env.DB_URI}/${process.env.DB_NAME}`
        );

        console.log(`MongoDB connected: ${connectionInstance.connection.host}`);

    } catch (error) {
        console.error("MongoDB connection error:", error);
        throw error;
    }
};

export { connectDb };