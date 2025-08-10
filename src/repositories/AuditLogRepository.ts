import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class AuditLogRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool, 'AuditLogs');
  }

  async createAuditLog(action: string, userId: number, details: string) {
    try {
      const query = 'INSERT INTO AuditLogs (action, userId, details) VALUES ($1, $2, $3) RETURNING *';
      const values = [action, userId, details];
      const result = await this.pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error('Error creating audit log:', error);
      throw error;
    }
  }

  async getAuditLogById(id: number) {
    try {
      const query = 'SELECT * FROM AuditLogs WHERE id = $1';
      const result = await this.pool.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error retrieving audit log:', error);
      throw error;
    }
  }
}

export { AuditLogRepository };