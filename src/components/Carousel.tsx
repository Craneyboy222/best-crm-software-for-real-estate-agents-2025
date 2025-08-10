import React, { useState } from 'react';

interface CarouselProps {
  items: string[];
}

const Carousel: React.FC<CarouselProps> = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextItem = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
  };

  const prevItem = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + items.length) % items.length);
  };

  return (
    <div className="relative flex items-center">
      <button onClick={prevItem} aria-label="Previous item">
        &lt;
      </button>
      <div className="flex-grow text-center p-4">
        <img src={items[currentIndex]} alt={`Carousel item ${currentIndex}`} className="mx-auto" />
      </div>
      <button onClick={nextItem} aria-label="Next item">
        &gt;
      </button>
    </div>
  );
};

export default Carousel;
