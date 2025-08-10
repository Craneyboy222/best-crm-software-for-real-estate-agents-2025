import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class UserRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool, 'Users');
  }

  async createUser(name: string, email: string, role: 'admin' | 'sales' | 'service') {
    try {
      const query = 'INSERT INTO Users (name, email, role) VALUES ($1, $2, $3) RETURNING *';
      const values = [name, email, role];
      const result = await this.pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }

  async getUserById(id: number) {
    try {
      const query = 'SELECT * FROM Users WHERE id = $1';
      const result = await this.pool.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error retrieving user:', error);
      throw error;
    }
  }
}

export { UserRepository };