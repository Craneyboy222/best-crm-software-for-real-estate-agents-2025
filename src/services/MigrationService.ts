import { migrate } from '../lib/migrations';

class MigrationService {
  async runMigrations(): Promise<void> {
    try {
      await migrate();
      console.log('Migrations completed successfully');
    } catch (error) {
      console.error('Migration error', error);
      throw error;
    }
  }
}

export default new MigrationService();