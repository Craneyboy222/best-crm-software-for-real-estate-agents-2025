import Redis from 'ioredis';

// Cache service with Redis integration
const redisClient = new Redis();

export class CacheService {
  static async getCache(key: string) {
    try {
      const data = await redisClient.get(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting cache:', error);
      throw new Error('Cache retrieval failed');
    }
  }

  static async setCache(key: string, value: any, expire: number = 3600) {
    try {
      await redisClient.set(key, JSON.stringify(value), 'EX', expire);
    } catch (error) {
      console.error('Error setting cache:', error);
      throw new Error('Cache set failed');
    }
  }
}