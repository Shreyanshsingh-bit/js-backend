import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB  = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        console.log(`\nDatabase has been connected ! DB host : ${connectionInstance.connection.host}`)
    } catch (error) {
        console.log("MONGODB CONNECTION ERROR: ", error);
        process.exit(1)
        
    }
}

export default connectDB;


// read about process.exit and connectionInstance by using console.log
// connectionInstance.connection.host used to show host info