import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class NotificationRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool, 'Notifications');
  }

  async createNotification(userId: number, message: string) {
    try {
      const query = 'INSERT INTO Notifications (userId, message) VALUES ($1, $2) RETURNING *';
      const values = [userId, message];
      const result = await this.pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error('Error creating notification:', error);
      throw error;
    }
  }

  async getNotificationById(id: number) {
    try {
      const query = 'SELECT * FROM Notifications WHERE id = $1';
      const result = await this.pool.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error retrieving notification:', error);
      throw error;
    }
  }
}

export { NotificationRepository };