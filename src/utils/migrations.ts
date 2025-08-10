import { query } from './database';

export const runMigration = async (migrationScript: string) => {
  try {
    await query(migrationScript);
    console.log('Migration ran successfully');
  } catch (err) {
    console.error('Error running migration', err);
    throw err;
  }
};

export const rollbackMigration = async (rollbackScript: string) => {
  try {
    await query(rollbackScript);
    console.log('Rollback ran successfully');
  } catch (err) {
    console.error('Error running rollback', err);
    throw err;
  }
};