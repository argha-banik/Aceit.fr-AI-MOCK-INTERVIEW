import mongoose from "mongoose";

export const connectdb = async () => {
    const uri = process.env.MONGODB_URI;

    try {
        await mongoose.connect(uri);
        console.log("Database Connected")
    } catch (error) {
        console.log(`DATABASE CONNECTION ERROR => ${error}`)
    }
}