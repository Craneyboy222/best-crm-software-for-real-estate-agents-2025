import React from 'react';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

const Loading: React.FC = () => (
  <div role="status" aria-label="Loading" className="flex justify-center items-center h-full">
    <AiOutlineLoading3Quarters className="animate-spin text-blue-500" size={30} />
  </div>
);

export default Loading;
