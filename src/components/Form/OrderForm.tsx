import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { TextField, Button, Select } from '../UI';

const orderSchema = z.object({
  userId: z.number().int().min(1, { message: 'User ID is required' }),
  serviceId: z.number().int().min(1, { message: 'Service ID is required' }),
  amount: z.number().min(0, { message: 'Amount must be a positive number' })
});

type OrderFormInputs = z.infer<typeof orderSchema>;

const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<OrderFormInputs>({
    resolver: zodResolver(orderSchema)
  });

  const onSubmit = async (data: OrderFormInputs) => {
    console.log(data);
    // Handle order creation logic
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" aria-label="Order Form">
      <TextField
        label="User ID"
        type="number"
        error={errors.userId?.message}
        {...register('userId', { valueAsNumber: true })}
        required
        aria-required="true"
      />
      <TextField
        label="Service ID"
        type="number"
        error={errors.serviceId?.message}
        {...register('serviceId', { valueAsNumber: true })}
        required
        aria-required="true"
      />
      <TextField
        label="Amount"
        type="number"
        error={errors.amount?.message}
        {...register('amount', { valueAsNumber: true })}
        required
        aria-required="true"
      />
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Processing...' : 'Place Order'}
      </Button>
    </form>
  );
};

export default OrderForm;