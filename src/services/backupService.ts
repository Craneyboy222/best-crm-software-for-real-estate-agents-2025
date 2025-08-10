import { exec } from 'child_process';

class BackupService {
  async backup(): Promise<void> {
    const command = `pg_dump ${process.env.DATABASE_URL} -F c -b -v -f backup.dump`;
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup error', error);
        throw error;
      }
      console.log('Backup completed successfully', stdout);
    });
  }
}

export default new BackupService();