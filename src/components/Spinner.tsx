import React from 'react';

const Spinner: React.FC = () => (
  <div
    role="status"
    className="inline-block w-8 h-8 border-4 border-t-4 border-gray-200 rounded-full animate-spin"
  >
    <span className="sr-only">Loading...</span>
  </div>
);

export default Spinner;
