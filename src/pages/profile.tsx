import React, { useState } from 'react';
import Head from 'next/head';

const ProfilePage: React.FC = () => {
  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState('john.doe@example.com');

  const handleSave = () => {
    // Placeholder for save logic
    alert('Profile saved!');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <Head>
        <title>Profile - Klipy</title>
      </Head>
      <div className="bg-white p-6 rounded shadow-md max-w-lg mx-auto">
        <h1 className="text-2xl font-bold mb-4">Profile</h1>
        <div className="mb-4">
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="border rounded p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="border rounded p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <button onClick={handleSave} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-opacity-50 transition">Save</button>
      </div>
    </div>
  );
};

export default ProfilePage;
