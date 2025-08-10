import { Server } from 'socket.io';
import { logger } from '../utils/logger';

export const setupNotifications = (io: Server) => {
  io.on('connection', (socket) => {
    logger.info('Client connected for notifications');

    socket.on('disconnect', () => {
      logger.info('Client disconnected from notifications');
    });
  });
};

export const sendNotification = (io: Server, userId: number, message: string) => {
  try {
    io.to(userId.toString()).emit('notification', message);
    logger.info('Notification sent', { userId, message });
  } catch (error) {
    logger.error('Error sending notification', { error });
  }
};