import React from 'react';

export function ProductTable() {
  // Demo Data (Baad mein hum isay DB se fetch karenge)
  const products = [
    { id: 1, name: "Royal Gold Bangle", price: 2500, category: "Metal", stock: 12, img: "https://via.placeholder.com/50" },
    { id: 2, name: "Crystal Glass Bangle", price: 1200, category: "Glass", stock: 0, img: "https://via.placeholder.com/50" },
    { id: 3, name: "Velvet Bridal Set", price: 5000, category: "Bridal", stock: 5, img: "https://via.placeholder.com/50" },
  ];

  return (
    <div className="bg-[#1f2937] rounded-2xl border border-gray-700 overflow-hidden shadow-2xl">
      <div className="p-6 border-b border-gray-700 flex justify-between items-center">
        <h3 className="text-xl font-bold text-[#b8926a]">Manage Inventory</h3>
        <button className="bg-[#b8926a] text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-[#9e6f29]">
          + Export CSV
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-[#111827] text-gray-400 text-xs uppercase tracking-widest">
            <tr>
              <th className="px-6 py-4">Product</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Stock</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-gray-800/50 transition-colors">
                <td className="px-6 py-4 flex items-center gap-3">
                  <img src={p.img} className="w-10 h-10 rounded-lg object-cover border border-[#b8926a]/20" alt="" />
                  <span className="text-sm font-semibold text-white">{p.name}</span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-400">{p.category}</td>
                <td className="px-6 py-4 text-sm font-bold text-[#b8926a]">PKR {p.price}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${p.stock > 0 ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                    {p.stock > 0 ? `${p.stock} In Stock` : 'Out of Stock'}
                  </span>
                </td>
                <td className="px-6 py-4 text-center space-x-3">
                  <button className="text-blue-400 hover:underline text-sm font-bold">Edit</button>
                  <button className="text-red-400 hover:underline text-sm font-bold">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}