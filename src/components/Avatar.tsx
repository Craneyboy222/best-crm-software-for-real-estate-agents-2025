import React from 'react';
import 'tailwindcss/tailwind.css';

interface AvatarProps {
  src: string;
  alt: string;
  size?: 'small' | 'medium' | 'large';
}

const sizeClasses = {
  small: 'w-8 h-8',
  medium: 'w-12 h-12',
  large: 'w-16 h-16'
};

const Avatar: React.FC<AvatarProps> = ({ src, alt, size = 'medium' }) => {
  return (
    <img
      className={`inline-block rounded-full ${sizeClasses[size]}`}
      src={src}
      alt={alt}
    />
  );
};

export default Avatar;
