import prisma from '../lib/database';

export const getPricing = async () => {
  return await prisma.pricing.findMany();
};

export const updatePricing = async (id: number, data: { serviceType?: string; price?: number; communicationVolume?: number; }) => {
  return await prisma.pricing.update({
    where: { id },
    data
  });
};
