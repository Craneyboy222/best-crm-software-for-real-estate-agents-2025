import { exec } from 'child_process';
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console(),
  ],
});

export const backupDatabase = (filePath: string) => {
  const command = `pg_dump -U ${process.env.DB_USER} -h ${process.env.DB_HOST} -d ${process.env.DB_NAME} -f ${filePath}`;

  exec(command, (error, stdout, stderr) => {
    if (error) {
      logger.error('Database backup failed', { error });
      return;
    }
    if (stderr) {
      logger.warn('Database backup stderr', { stderr });
    }
    logger.info('Database backup completed', { stdout });
  });
};