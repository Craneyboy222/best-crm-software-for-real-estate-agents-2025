import React from 'react';
import Link from 'next/link';
import Head from 'next/head';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      <Head>
        <title>Welcome to Klipy - Automated Sales Administration</title>
      </Head>
      <header className="text-center">
        <h1 className="text-4xl font-bold mb-4">Klipy</h1>
        <p className="text-xl mb-8">Automate your sales administration with ease.</p>
        <Link href="/login">
          <a className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-opacity-50 transition">Get Started</a>
        </Link>
      </header>
    </div>
  );
};

export default HomePage;
