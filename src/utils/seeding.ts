import { query } from './database';

export const seedDatabase = async (seedData: { table: string, data: any[] }[]) => {
  for (const { table, data } of seedData) {
    for (const item of data) {
      try {
        const keys = Object.keys(item).join(', ');
        const values = Object.values(item);
        const placeholders = values.map((_, i) => `$${i + 1}`).join(', ');
        const text = `INSERT INTO ${table} (${keys}) VALUES (${placeholders}) RETURNING *`;
        await query(text, values);
      } catch (err) {
        console.error(`Error seeding table ${table}`, err);
        throw err;
      }
    }
  }
};