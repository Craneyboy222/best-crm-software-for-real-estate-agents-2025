import React, { InputHTMLAttributes } from 'react';

interface RadioProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  options: { value: string; label: string }[];
}

const Radio: React.FC<RadioProps> = ({ label, name, options, ...props }) => (
  <fieldset className="mb-4">
    <legend className="text-sm font-bold text-gray-700 mb-2">{label}</legend>
    {options.map(option => (
      <div key={option.value} className="flex items-center mb-2">
        <input
          type="radio"
          name={name}
          value={option.value}
          id={`${name}-${option.value}`}
          className="form-radio h-4 w-4 text-blue-600"
          {...props}
        />
        <label className="ml-2 text-sm font-medium text-gray-900" htmlFor={`${name}-${option.value}`}>{option.label}</label>
      </div>
    ))}
  </fieldset>
);

export default Radio;
