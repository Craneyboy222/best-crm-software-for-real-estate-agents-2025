import React from 'react';

interface MetricProps {
  label: string;
  value: number;
  change: number;
  unit?: string;
}

export const Metric: React.FC<MetricProps> = ({ label, value, change, unit }) => {
  const changeType = change > 0 ? 'increase' : 'decrease';

  return (
    <div className="bg-white p-5 shadow rounded-lg">
      <div className="flex items-center">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-500 truncate">
            {label}
          </p>
          <p className="mt-1 text-3xl font-semibold text-gray-900">
            {value}
            {unit && <span className="text-xl font-normal text-gray-500">{unit}</span>}
          </p>
        </div>
        <div className={`text-sm ${changeType === 'increase' ? 'text-green-500' : 'text-red-500'}`}>  
          {changeType === 'increase' ? '+' : '-'}{Math.abs(change)}%
        </div>
      </div>
    </div>
  );
};

export default Metric;