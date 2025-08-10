import React from 'react';

type ReviewProps = {
  user: string;
  rating: number;
  comment: string;
};

const Review: React.FC<ReviewProps> = ({ user, rating, comment }) => (
  <div className="border-t border-gray-200 pt-4">
    <div className="flex items-center justify-between">
      <h4 className="text-sm font-medium text-gray-900">{user}</h4>
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`h-5 w-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.392 4.287a1 1 0 00.95.69h4.502c.969 0 1.371 1.24.588 1.81l-3.637 2.636a1 1 0 00-.364 1.118l1.392 4.287c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.637 2.636c-.784.57-1.838-.197-1.539-1.118l1.392-4.287a1 1 0 00-.364-1.118L2.215 9.714c-.783-.57-.38-1.81.588-1.81h4.502a1 1 0 00.95-.69l1.392-4.287z" />
          </svg>
        ))}
      </div>
    </div>
    <p className="mt-2 text-sm text-gray-500">{comment}</p>
  </div>
);

export default Review;
