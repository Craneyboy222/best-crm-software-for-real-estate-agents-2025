import { Client } from 'pg';

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  // Additional setup code...
});

afterAll(async () => {
  const client = new Client();
  await client.connect();
  await client.query('DELETE FROM Users;');
  await client.query('DELETE FROM Communications;');
  await client.query('DELETE FROM Pricing;');
  await client.query('DELETE FROM Transactions;');
  await client.end();
});