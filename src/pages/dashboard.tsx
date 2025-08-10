import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

const DashboardPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <Head>
        <title>Dashboard - Klipy</title>
      </Head>
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <nav>
          <Link href="/profile"><a className="mr-4 text-blue-500">Profile</a></Link>
          <Link href="/products"><a className="mr-4 text-blue-500">Products</a></Link>
          <Link href="/orders"><a className="text-blue-500">Orders</a></Link>
        </nav>
      </header>
      <main>
        <section>
          <h2 className="text-xl font-semibold mb-4">Sales Overview</h2>
          <div className="bg-white p-4 rounded shadow-md">
            {/* Placeholder for charts and data visualizations */}
            <p>Sales data and analytics will be displayed here.</p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;
