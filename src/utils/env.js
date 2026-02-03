import "dotenv/config"

export const ENV = {
    PORT: process.env.PORT,
    NODE_ENV: process.env.NODE_ENV,
    LOG_LEVEL:process.env.LOG_LEVEL,
    MONGO_URI: process.env.MONGO_URI
}