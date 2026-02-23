import mongoose from 'mongoose'
import { ENV } from './env.js'

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(ENV.DB_URL)
        console.log(`Connected to database: ${conn}`)
    } catch (error) {
        console.log(`Failed to connect the database ${error}`)
        process.exit(1)   
    }
}