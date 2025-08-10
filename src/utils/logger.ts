import { createLogger, transports, format } from 'winston';

const logger = createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp(),
    format.json()
  ),
  transports: [
    new transports.Console(),
    new transports.File({ filename: 'app.log' })
  ],
});

export default logger;

export const logRequest = (req, res, next) => {
  logger.info(`Received ${req.method} request for ${req.url}`);
  next();
};