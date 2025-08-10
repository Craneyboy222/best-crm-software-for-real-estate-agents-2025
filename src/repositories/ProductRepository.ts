import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class ProductRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool, 'Products');
  }

  async createProduct(name: string, price: number) {
    try {
      const query = 'INSERT INTO Products (name, price) VALUES ($1, $2) RETURNING *';
      const values = [name, price];
      const result = await this.pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  }

  async getProductById(id: number) {
    try {
      const query = 'SELECT * FROM Products WHERE id = $1';
      const result = await this.pool.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error retrieving product:', error);
      throw error;
    }
  }
}

export { ProductRepository };