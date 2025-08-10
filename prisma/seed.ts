import { PrismaClient } from '@prisma/client';
import users from './seed/users';
import products from './seed/products';
import orders from './seed/orders';

const prisma = new PrismaClient();

async function main() {
  await prisma.user.createMany({ data: users });
  await prisma.pricing.createMany({ data: products });
  await prisma.transactions.createMany({ data: orders });
}

main().catch(e => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});