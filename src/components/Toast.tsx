import React, { useEffect } from 'react';

type ToastProps = {
  message: string;
  duration?: number;
  onClose: () => void;
};

const Toast: React.FC<ToastProps> = ({ message, duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div
      role="status"
      className="fixed bottom-4 right-4 bg-gray-800 text-white p-3 rounded-lg shadow-lg"
    >
      {message}
    </div>
  );
};

export default Toast;
