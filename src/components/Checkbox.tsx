import React, { InputHTMLAttributes } from 'react';

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, ...props }) => (
  <div className="flex items-center mb-4">
    <input
      type="checkbox"
      className="form-checkbox h-4 w-4 text-blue-600"
      {...props}
    />
    <label className="ml-2 text-sm font-medium text-gray-900" htmlFor={props.id}>{label}</label>
  </div>
);

export default Checkbox;
