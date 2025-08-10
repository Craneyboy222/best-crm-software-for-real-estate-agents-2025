import React, { useState } from 'react';

interface FilterProps {
  options: string[];
  onFilterChange: (selected: string[]) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onFilterChange }) => {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const handleChange = (option: string) => {
    const newSelectedOptions = selectedOptions.includes(option)
      ? selectedOptions.filter((opt) => opt !== option)
      : [...selectedOptions, option];
    setSelectedOptions(newSelectedOptions);
    onFilterChange(newSelectedOptions);
  };

  return (
    <div className="flex flex-col p-4">
      {options.map((option) => (
        <label key={option} className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={selectedOptions.includes(option)}
            onChange={() => handleChange(option)}
            aria-label={`Filter option ${option}`}
          />
          <span>{option}</span>
        </label>
      ))}
    </div>
  );
};

export default Filter;
