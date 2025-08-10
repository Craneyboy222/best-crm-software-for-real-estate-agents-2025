import React from 'react';

type DividerProps = {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
};

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal', className }) => (
  <div
    className={`border-${orientation === 'horizontal' ? 't' : 'l'} border-gray-300 ${className}`}
    role="separator"
  />
);

export default Divider;
