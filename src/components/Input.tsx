import React, { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Input: React.FC<InputProps> = ({ label, ...props }) => (
  <div className="flex flex-col mb-4">
    <label className="mb-2 text-sm font-bold text-gray-700" htmlFor={props.id}>{label}</label>
    <input
      className="border rounded py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline"
      {...props}
    />
  </div>
);

export default Input;
