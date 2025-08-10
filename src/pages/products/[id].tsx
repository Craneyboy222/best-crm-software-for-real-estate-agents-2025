import React from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  // Placeholder for product detail fetch logic
  const product = { id: 1, name: 'Basic Plan', description: 'This is a basic plan.', price: 9.99 };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <Head>
        <title>{product.name} - Klipy</title>
      </Head>
      <div className="bg-white p-6 rounded shadow-md max-w-lg mx-auto">
        <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
        <p className="text-gray-700 mb-4">{product.description}</p>
        <p className="text-lg font-semibold">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default ProductDetailPage;
