import React from 'react';
import { NavLink } from 'react-router-dom';
import 'tailwindcss/tailwind.css';

interface MenuProps {
  items: { name: string; path: string }[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <nav>
      <ul className="flex space-x-4">
        {items.map((item, index) => (
          <li key={index}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                isActive ? 'text-blue-600 font-bold' : 'text-gray-600 hover:text-blue-600'
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;
