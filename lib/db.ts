import mongoose from "mongoose";

let cached = (global as any).mongoose;

if (!cached) {
    cached = (global as any).mongoose = { conn: null, promise: null };
}

async function connectDB() {
    const rawURI = "mongodb+srv://bstteam114_db_user:9cyXsBbYinyqj98r@cluster0.n86hek9.mongodb.net/my_editor_db?appName=Cluster0";
    const MONGODB_URI = rawURI.trim();

    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
        };



        cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
            console.log("MongoDB connected successfully");
            return mongoose;
        }).catch(err => {
            console.error("CRITICAL MongoDB Error:", err.message);
            throw err;
        });
    }
    cached.conn = await cached.promise;
    return cached.conn;
}

export default connectDB;
