import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB= async () => {
    try {
        const connectioninstance=await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
        console.log(`\n MongoDB connected !! DB HOST: ${connectioninstance.connection.host} \n`);

    } catch (error) {
        console.error("MONGODB connection error: ", error);
        process.exit(1);
    }
}

export default connectDB;