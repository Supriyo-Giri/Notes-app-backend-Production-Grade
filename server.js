import app from "./src/app.js";
import { connectDb } from "./src/db/db.js";
import { ENV } from './src/utils/env.js'
import logger from './src/utils/logger.js'

app.listen(ENV.PORT,()=>{
    // console.log("Server started on port: ",ENV.PORT);
    connectDb();
    logger.info(`Server started on port: ${ENV.PORT}`)
})