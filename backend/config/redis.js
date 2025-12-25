import { createClient } from "redis";
import { env } from "./env.js";
import { logger } from "../utils/logger.js";

export const redis = createClient({ url: env.redisUrl });
try {
    await redis.connect();
} catch (error) {
    logger.error("Error connecting to Redis:", error);
}
