import React from 'react';

interface SortProps {
  options: { label: string; value: string }[];
  onSortChange: (sortValue: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSortChange }) => {
  return (
    <div className="p-4">
      <select
        onChange={(e) => onSortChange(e.target.value)}
        className="border p-2"
        aria-label="Sort options"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Sort;
