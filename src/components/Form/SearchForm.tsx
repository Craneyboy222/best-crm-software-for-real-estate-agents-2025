import React from 'react';
import { useForm } from 'react-hook-form';
import { TextField, Button } from '../UI';

type SearchFormInputs = {
  query: string;
};

const SearchForm: React.FC = () => {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<SearchFormInputs>();

  const onSubmit = async (data: SearchFormInputs) => {
    console.log(data);
    // Handle search logic
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" aria-label="Search Form">
      <TextField
        label="Search"
        {...register('query')}
        required
        aria-required="true"
      />
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Searching...' : 'Search'}
      </Button>
    </form>
  );
};

export default SearchForm;