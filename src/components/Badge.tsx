import React from 'react';
import classNames from 'classnames';
import 'tailwindcss/tailwind.css';

interface BadgeProps {
  text: string;
  color?: 'red' | 'green' | 'blue' | 'yellow';
}

const Badge: React.FC<BadgeProps> = ({ text, color = 'blue' }) => {
  const colorClasses = {
    red: 'bg-red-100 text-red-800',
    green: 'bg-green-100 text-green-800',
    blue: 'bg-blue-100 text-blue-800',
    yellow: 'bg-yellow-100 text-yellow-800'
  };

  return (
    <span
      className={classNames('inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium', colorClasses[color])}
    >
      {text}
    </span>
  );
};

export default Badge;
