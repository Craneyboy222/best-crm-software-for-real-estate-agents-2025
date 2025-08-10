import React from 'react';
import { Link } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav>
      <ul className="flex space-x-4">
        <li><Link to="/dashboard" className="hover:underline">Dashboard</Link></li>
        <li><Link to="/sales" className="hover:underline">Sales</Link></li>
        <li><Link to="/analytics" className="hover:underline">Analytics</Link></li>
        <li><Link to="/settings" className="hover:underline">Settings</Link></li>
      </ul>
    </nav>
  );
};

export default Navigation;