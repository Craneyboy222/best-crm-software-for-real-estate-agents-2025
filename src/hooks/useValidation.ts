import { useState, useEffect } from 'react';

export const useValidation = <T>(values: T, validate: (values: T) => { [key: string]: string }) => {
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    setErrors(validate(values));
  }, [values, validate]);

  return { errors };
};