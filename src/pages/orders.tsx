import React from 'react';
import Head from 'next/head';

const OrdersPage: React.FC = () => {
  const orders = [
    { id: 1, date: '2023-01-15', amount: 29.99 },
    { id: 2, date: '2023-02-10', amount: 19.99 },
    { id: 3, date: '2023-03-05', amount: 49.99 }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <Head>
        <title>Orders - Klipy</title>
      </Head>
      <h1 className="text-3xl font-bold mb-8">Orders</h1>
      <table className="min-w-full bg-white">
        <thead>
          <tr>
            <th className="py-2 px-4 border-b">Order ID</th>
            <th className="py-2 px-4 border-b">Date</th>
            <th className="py-2 px-4 border-b">Amount</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id}>
              <td className="py-2 px-4 border-b">{order.id}</td>
              <td className="py-2 px-4 border-b">{order.date}</td>
              <td className="py-2 px-4 border-b">${order.amount.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrdersPage;
