import mongoose from 'mongoose'
import { ENV } from '../utils/env.js'
import logger from '../utils/logger.js'

export const connectDb = async () =>{
    try {
        const conn = await mongoose.connect(ENV.MONGO_URI);
        logger.info(`Connected to mongoDB: ${conn.connection.host}`);
    } catch (error) {
        logger.error(`Error in connecting mongodb: ${error}`);
        process.exit(1);
    }
}