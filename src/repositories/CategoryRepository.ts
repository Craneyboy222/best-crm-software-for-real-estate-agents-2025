import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class CategoryRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool, 'Categories');
  }

  async createCategory(name: string) {
    try {
      const query = 'INSERT INTO Categories (name) VALUES ($1) RETURNING *';
      const values = [name];
      const result = await this.pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error('Error creating category:', error);
      throw error;
    }
  }

  async getCategoryById(id: number) {
    try {
      const query = 'SELECT * FROM Categories WHERE id = $1';
      const result = await this.pool.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error retrieving category:', error);
      throw error;
    }
  }
}

export { CategoryRepository };