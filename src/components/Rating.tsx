import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

interface RatingProps {
  max: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ max, onRate }) => {
  const [rating, setRating] = useState(0);

  const handleRating = (rate: number) => {
    setRating(rate);
    onRate(rate);
  };

  return (
    <div className="flex">
      {Array.from({ length: max }, (_, i) => (
        <FaStar
          key={i}
          size={24}
          className={i < rating ? 'text-yellow-500' : 'text-gray-300'}
          onClick={() => handleRating(i + 1)}
          aria-label={`Rate ${i + 1} star`}
        />
      ))}
    </div>
  );
};

export default Rating;
