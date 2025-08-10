import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class OrderRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool, 'Orders');
  }

  async createOrder(userId: number, productId: number, quantity: number) {
    try {
      const query = 'INSERT INTO Orders (userId, productId, quantity) VALUES ($1, $2, $3) RETURNING *';
      const values = [userId, productId, quantity];
      const result = await this.pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  }

  async getOrderById(id: number) {
    try {
      const query = 'SELECT * FROM Orders WHERE id = $1';
      const result = await this.pool.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error retrieving order:', error);
      throw error;
    }
  }
}

export { OrderRepository };