import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class ReviewRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool, 'Reviews');
  }

  async createReview(userId: number, productId: number, rating: number, comment: string) {
    try {
      const query = 'INSERT INTO Reviews (userId, productId, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *';
      const values = [userId, productId, rating, comment];
      const result = await this.pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error('Error creating review:', error);
      throw error;
    }
  }

  async getReviewById(id: number) {
    try {
      const query = 'SELECT * FROM Reviews WHERE id = $1';
      const result = await this.pool.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error retrieving review:', error);
      throw error;
    }
  }
}

export { ReviewRepository };