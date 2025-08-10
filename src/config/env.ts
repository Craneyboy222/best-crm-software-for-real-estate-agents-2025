import dotenv from 'dotenv';
dotenv.config();

export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://localhost:5432/klipy_db';
export const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';
export const AWS_REGION = process.env.AWS_REGION || 'us-west-2';
export const LOG_LEVEL = process.env.LOG_LEVEL || 'info';