import dotenv from 'dotenv'
dotenv.config()

export const ENV = {
    PORT: process.env.PORT || 3001,
    NODE_ENV: process.env.NODE_ENV,
    DB_URL: process.env.DB_URL,
    JWT_SECRET_KEY: process.env.JWT_SECRET_KEY,
}