import { Pool } from 'pg';

class BaseRepository {
  protected pool: Pool;
  protected tableName: string;

  constructor(pool: Pool, tableName: string) {
    this.pool = pool;
    this.tableName = tableName;
  }

  async getAll() {
    try {
      const query = `SELECT * FROM ${this.tableName}`;
      const result = await this.pool.query(query);
      return result.rows;
    } catch (error) {
      console.error(`Error retrieving data from ${this.tableName}:`, error);
      throw error;
    }
  }

  async deleteById(id: number) {
    try {
      const query = `DELETE FROM ${this.tableName} WHERE id = $1 RETURNING *`;
      const result = await this.pool.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      console.error(`Error deleting record from ${this.tableName}:`, error);
      throw error;
    }
  }
}

export { BaseRepository };