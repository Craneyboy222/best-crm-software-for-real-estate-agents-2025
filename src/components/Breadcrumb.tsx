import React from 'react';
import { Link } from 'react-router-dom';
import 'tailwindcss/tailwind.css';

interface BreadcrumbProps {
  paths: { name: string; link: string }[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ paths }) => {
  return (
    <nav className="text-gray-500" aria-label="Breadcrumb">
      <ol className="list-reset flex">
        {paths.map((path, index) => (
          <li key={index} className="flex items-center">
            <Link to={path.link} className="text-blue-600 hover:underline">
              {path.name}
            </Link>
            {index < paths.length - 1 && <span className="mx-2">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
