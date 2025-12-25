import app from "./app.js";
import { env } from "./config/env.js";
import { sequelize } from "./config/db.js";
import { logger } from "./utils/logger.js";

await sequelize.sync();

app.listen(env.port, () => {
    logger.info(`Server running on port ${env.port}`);
}); 
