import React from 'react';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-700 text-white p-4">
      <h2 className="text-lg font-semibold">Sidebar</h2>
      <ul>
        <li className="mt-2"><a href="#" className="block hover:bg-gray-600 p-2">Link 1</a></li>
        <li className="mt-2"><a href="#" className="block hover:bg-gray-600 p-2">Link 2</a></li>
        <li className="mt-2"><a href="#" className="block hover:bg-gray-600 p-2">Link 3</a></li>
      </ul>
    </aside>
  );
};

export default Sidebar;