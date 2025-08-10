import { seedDatabase } from '../utils/seeding';

const seedData = [
  {
    table: 'Users',
    data: [
      { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'sales' },
    ],
  },
  {
    table: 'Pricing',
    data: [
      { id: 1, serviceType: 'basic', price: 9.99, communicationVolume: 100 },
      { id: 2, serviceType: 'premium', price: 19.99, communicationVolume: 500 },
    ],
  },
];

seedDatabase(seedData).then(() => {
  console.log('Seeding completed');
}).catch((err) => {
  console.error('Seeding error', err);
});