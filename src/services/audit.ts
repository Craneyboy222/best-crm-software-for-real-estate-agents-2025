import fs from 'fs';
import path from 'path';

const logPath = path.join(__dirname, '../../logs/audit.log');

export const logAuditEvent = (event: string) => {
  const timestamp = new Date().toISOString();
  const logMessage = `${timestamp} - ${event}\n`;
  fs.appendFileSync(logPath, logMessage);
};