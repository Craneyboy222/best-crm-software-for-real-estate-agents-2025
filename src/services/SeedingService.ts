import DatabaseService from './DatabaseService';

class SeedingService {
  async seed(): Promise<void> {
    try {
      await DatabaseService.insert('Users', { id: 1, name: 'Admin User', email: 'admin@example.com', role: 'admin' });
      console.log('Seeding completed successfully');
    } catch (error) {
      console.error('Seeding error', error);
      throw error;
    }
  }
}

export default new SeedingService();