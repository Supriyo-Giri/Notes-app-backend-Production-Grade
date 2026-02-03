import winston from "winston";
import os from "os";
import { ENV } from './env.js'

const { combine, timestamp, printf, colorize, errors, metadata } =
  winston.format;

// Default metadata for the app
const defaultMeta = {
  appName: "NODE-APPLICATION",
  version: "1.0.0",
  environment: ENV.NODE_ENV ,
  hostname: os.hostname(),
  pid: process.pid,
};

// Custom log format
// const logFormat = printf(({ level, message, timestamp, stack, metadata }) => {
//   return `${timestamp} [${level}]: ${stack || message} ${JSON.stringify(
//     metadata
//   )}`;
// });

const logFormat = printf(({ level, message, timestamp, stack, metadata }) => {
  return `${timestamp} [${level}]: ${stack || message}`;
});

const logger = winston.createLogger({
  level: ENV.LOG_LEVEL || "info",
  defaultMeta,
  format: combine(
    timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    errors({ stack: true }),
    metadata({ fillExcept: ["message", "level", "timestamp", "stack"] }),
    logFormat
  ),
  transports: [
    // Console
    new winston.transports.Console({
      format: combine(colorize(), logFormat),
    }),

    // Error logs
    new winston.transports.File({
      filename: "logs/error.log",
      level: "error",
    }),

    // Combined logs
    new winston.transports.File({
      filename: "logs/combined.log",
    }),
  ],
});

// Handle uncaught exceptions
logger.exceptions.handle(
  new winston.transports.File({ filename: "logs/exceptions.log" })
);

// Handle unhandled promise rejections
process.on("unhandledRejection", (reason) => {
  logger.error("Unhandled Rejection", reason);
});

export default logger;
