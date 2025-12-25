import dotenv from "dotenv";
dotenv.config();

export const env = {
    port: process.env.PORT || 5000,
    dbUrl: process.env.DATABASE_URL,
    jwtSecret: process.env.JWT_SECRET,
    jwtExpires: process.env.JWT_EXPIRES,
    redisUrl: process.env.REDIS_URL,
    nodeEnv: process.env.NODE_ENV
};
