import React from 'react';
import { useState } from 'react';

interface ImageProps {
  src: string;
  alt: string;
  className?: string;
}

const Image: React.FC<ImageProps> = ({ src, alt, className }) => {
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    setHasError(true);
  };

  if (hasError) {
    return <div role="alert" className="text-red-500">Image failed to load.</div>;
  }

  return <img src={src} alt={alt} className={className} onError={handleError} />;
};

export default Image;