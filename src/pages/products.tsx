import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

const ProductsPage: React.FC = () => {
  const products = [
    { id: 1, name: 'Basic Plan', price: 9.99 },
    { id: 2, name: 'Pro Plan', price: 19.99 },
    { id: 3, name: 'Enterprise Plan', price: 49.99 }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <Head>
        <title>Products - Klipy</title>
      </Head>
      <h1 className="text-3xl font-bold mb-8">Products</h1>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <li key={product.id} className="bg-white p-6 rounded shadow-md">
            <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
            <p className="text-gray-700 mb-4">${product.price.toFixed(2)}</p>
            <Link href={`/products/${product.id}`}>
              <a className="text-blue-500">View Details</a>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductsPage;
