import React, { useState, ReactNode } from 'react';
import 'tailwindcss/tailwind.css';

interface TabsProps {
  labels: string[];
  children: ReactNode[];
}

const Tabs: React.FC<TabsProps> = ({ labels, children }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      <div className="flex border-b">
        {labels.map((label, index) => (
          <button
            key={index}
            className={`px-4 py-2 -mb-px font-semibold transition-colors duration-300 border-b-2 rounded-t ${
              activeTab === index ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-blue-600'
            }`}
            onClick={() => setActiveTab(index)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="p-4">
        {children[activeTab]}
      </div>
    </div>
  );
};

export default Tabs;
