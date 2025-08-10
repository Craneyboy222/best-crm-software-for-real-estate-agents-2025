import React from 'react';

type NotificationProps = {
  title: string;
  message: string;
  onClose: () => void;
};

const Notification: React.FC<NotificationProps> = ({ title, message, onClose }) => (
  <div
    role="alert"
    aria-live="assertive"
    className="max-w-md w-full bg-white shadow-lg rounded-lg pointer-events-auto"
  >
    <div className="p-4">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <span className="text-xl font-semibold">{title}</span>
        </div>
        <div className="ml-3 w-0 flex-1">
          <p className="text-gray-500">{message}</p>
        </div>
        <div className="ml-4 flex-shrink-0 flex">
          <button
            onClick={onClose}
            className="bg-white rounded-md text-gray-400 hover:text-gray-500"
          >
            <span className="sr-only">Close</span>
            &times;
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default Notification;
