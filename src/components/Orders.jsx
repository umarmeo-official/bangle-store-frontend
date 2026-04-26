import React, { useState, useEffect } from 'react';
import axios from 'axios';

export function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Database se orders fetch karne ke liye
    axios.get('https://bangle-store-server.vercel.app/api/orders/all')
      .then(res => setOrders(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="bg-[#1e293b] rounded-2xl border border-gray-700 overflow-hidden shadow-2xl animate-in fade-in duration-500">
      <div className="p-6 bg-[#111827] border-b border-[#b8926a]/20">
        <h3 className="text-[#b8926a] font-bold uppercase tracking-widest text-lg">Customer Orders</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-[#0f172a] text-gray-500 text-[10px] uppercase tracking-[2px]">
            <tr>
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Total Amount</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {orders.map((order) => (
              <tr key={order._id} className="hover:bg-gray-800/40 transition-colors text-sm">
                <td className="px-6 py-4 text-gray-400 font-mono text-xs">{order._id.substring(0, 10)}...</td>
                <td className="px-6 py-4 text-white font-medium">{order.userName}</td>
                <td className="px-6 py-4 text-[#b8926a] font-bold">PKR {order.totalPrice}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                    order.status === 'Delivered' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-500'
                  }`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <button className="bg-gray-700 text-white px-3 py-1 rounded text-xs hover:bg-[#b8926a] transition-all">View Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}