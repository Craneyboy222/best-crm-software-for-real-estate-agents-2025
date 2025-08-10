import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCharge = async (amount, currency, source, description) => {
  try {
    return await stripe.charges.create({
      amount,
      currency,
      source,
      description
    });
  } catch (error) {
    throw new Error('Payment processing failed');
  }
};