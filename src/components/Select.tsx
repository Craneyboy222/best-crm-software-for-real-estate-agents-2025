import React, { SelectHTMLAttributes } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string }[];
}

const Select: React.FC<SelectProps> = ({ label, options, ...props }) => (
  <div className="flex flex-col mb-4">
    <label className="mb-2 text-sm font-bold text-gray-700" htmlFor={props.id}>{label}</label>
    <select
      className="border rounded py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline"
      {...props}
    >
      {options.map(option => (
        <option key={option.value} value={option.value}>{option.label}</option>
      ))}
    </select>
  </div>
);

export default Select;
