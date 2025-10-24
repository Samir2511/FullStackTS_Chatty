import mongoose from "mongoose";
const connectDB = async () => {
    const dbUri = process.env.MONGODB_URI;
    if (!dbUri) {
        throw new Error("Database connection URI is not defined in the environment variables");
    }
    await mongoose
        .connect(dbUri)
        .then(() => {
        console.log("MongoDB connected");
    })
        .catch((error) => {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);
    });
};
export default connectDB;
