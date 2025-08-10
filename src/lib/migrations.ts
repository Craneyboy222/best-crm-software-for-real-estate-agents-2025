import { query } from './database';

export const migrate = async () => {
  const migrations = [
    `CREATE TABLE IF NOT EXISTS Users (id INT PRIMARY KEY, name VARCHAR(255), email VARCHAR(255), role ENUM('admin', 'sales', 'service'));`,
    `CREATE TABLE IF NOT EXISTS Communications (id INT PRIMARY KEY, userId INT, type ENUM('email', 'call', 'chat'), timestamp DATETIME);`,
    `CREATE TABLE IF NOT EXISTS Pricing (id INT PRIMARY KEY, serviceType VARCHAR(255), price DECIMAL(10, 2), communicationVolume INT);`,
    `CREATE TABLE IF NOT EXISTS Transactions (id INT PRIMARY KEY, userId INT, serviceId INT, amount DECIMAL(10, 2), transactionDate DATETIME);`
  ];

  for (const migration of migrations) {
    await query(migration, []);
  }
};