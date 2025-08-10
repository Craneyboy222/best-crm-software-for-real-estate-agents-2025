import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { TextField, Button, Select } from '../UI';

const productSchema = z.object({
  serviceType: z.string().min(1, { message: 'Service type is required' }),
  price: z.number().min(0, { message: 'Price must be a positive number' }),
  communicationVolume: z.number().int().min(0, { message: 'Communication volume must be a positive integer' })
});

type ProductFormInputs = z.infer<typeof productSchema>;

const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProductFormInputs>({
    resolver: zodResolver(productSchema)
  });

  const onSubmit = async (data: ProductFormInputs) => {
    console.log(data);
    // Handle product creation logic
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" aria-label="Product Form">
      <TextField
        label="Service Type"
        error={errors.serviceType?.message}
        {...register('serviceType')}
        required
        aria-required="true"
      />
      <TextField
        label="Price"
        type="number"
        error={errors.price?.message}
        {...register('price', { valueAsNumber: true })}
        required
        aria-required="true"
      />
      <TextField
        label="Communication Volume"
        type="number"
        error={errors.communicationVolume?.message}
        {...register('communicationVolume', { valueAsNumber: true })}
        required
        aria-required="true"
      />
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Saving...' : 'Save Product'}
      </Button>
    </form>
  );
};

export default ProductForm;