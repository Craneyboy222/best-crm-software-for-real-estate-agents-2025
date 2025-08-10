import React from 'react';
import { Bar } from 'react-chartjs-2';

interface ChartProps {
  data: any;
  options?: any;
  className?: string;
}

const Chart: React.FC<ChartProps> = ({ data, options, className }) => {
  return (
    <div className={className} role="img" aria-label="Chart">
      <Bar data={data} options={options} />
    </div>
  );
};

export default Chart;