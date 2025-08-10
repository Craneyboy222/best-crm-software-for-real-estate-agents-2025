import React from 'react';
import { useForm } from 'react-hook-form';
import { Select, Button } from '../UI';

type FilterFormInputs = {
  role: 'admin' | 'sales' | 'service';
};

const FilterForm: React.FC = () => {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<FilterFormInputs>();

  const onSubmit = async (data: FilterFormInputs) => {
    console.log(data);
    // Handle filter logic
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" aria-label="Filter Form">
      <Select
        label="Role"
        {...register('role')}
        options={[
          { value: 'admin', label: 'Admin' },
          { value: 'sales', label: 'Sales' },
          { value: 'service', label: 'Service' }
        ]}
        required
        aria-required="true"
      />
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Filtering...' : 'Filter'}
      </Button>
    </form>
  );
};

export default FilterForm;