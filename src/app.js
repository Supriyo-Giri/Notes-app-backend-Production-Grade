import express from 'express'
import logger from './utils/logger.js'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'
import noteRoutes from './routes/note.route.js'
// import RedisStore from "rate-limit-redis";

const app = express();

const limiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	limit: 100, // Limit each IP to 100 requests per `window`
	standardHeaders: 'draft-8',
	legacyHeaders: false,
	ipv6Subnet: 56,
});

// middlewares
app.use(express.json());
app.use(helmet())
app.use(limiter)


//routes
app.use('/api/note',noteRoutes)


export default app;