import React from 'react';
import { AiOutlineLeft, AiOutlineRight } from 'react-icons/ai';
import classNames from 'classnames';
import 'tailwindcss/tailwind.css';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const handlePrevious = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <nav className="flex items-center justify-between" aria-label="Pagination">
      <button
        onClick={handlePrevious}
        className={classNames('px-2 py-1', {
          'text-gray-500': currentPage === 1,
          'text-blue-500 hover:text-blue-700': currentPage > 1
        })}
        aria-label="Previous Page"
        disabled={currentPage === 1}
      >
        <AiOutlineLeft />
      </button>
      <span className="px-3">
        Page {currentPage} of {totalPages}
      </span>
      <button
        onClick={handleNext}
        className={classNames('px-2 py-1', {
          'text-gray-500': currentPage === totalPages,
          'text-blue-500 hover:text-blue-700': currentPage < totalPages
        })}
        aria-label="Next Page"
        disabled={currentPage === totalPages}
      >
        <AiOutlineRight />
      </button>
    </nav>
  );
};

export default Pagination;
