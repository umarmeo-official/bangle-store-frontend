import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // 1. Navigate import kiya
import { FaEdit, FaTrash, FaBoxOpen } from 'react-icons/fa';

export function ShowProduct({setView, setEditProductId}) {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate(); // 2. Navigate hook initialize kiya

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('https://bangle-store-server.vercel.app/api/products/all');
      setProducts(res.data);
    } catch (err) { console.error("Data load nahi hua", err); }
  };

  // --- DELETE LOGIC ---
  const handleDelete = async (id) => {
    if (window.confirm("⚠️ Are you sure you want to remove this item?")) {
      try {
        await axios.delete(`https://bangle-store-server.vercel.app/api/products/${id}`);
        alert("Item deleted successfully!");
        fetchProducts(); 
      } catch (err) { alert("Failed to delete the item!"); }
    }
  };

  return (
    <div className="w-full animate-in fade-in duration-500">
      <div className="bg-[#111827] rounded-3xl border border-gray-800 overflow-hidden shadow-2xl">
        <div className="p-8 bg-[#1e293b]/30 flex justify-between items-center border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#b8926a]/10 rounded-lg">
              <FaBoxOpen className="text-[#b8926a]" />
            </div>
            <h3 className="text-white font-bold uppercase tracking-[0.2em] text-sm">Bangle Inventory</h3>
          </div>
          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest bg-black/20 px-3 py-1 rounded-full border border-gray-800">
            {products.length} Active Listings
          </span>
        </div>

        <div className="overflow-x-auto scrollbar-hide">
          <table className="w-full text-left">
            <thead className="bg-[#0f172a]/50 text-[#b8926a] text-[10px] uppercase tracking-[2px] font-bold">
              <tr>
                <th className="px-8 py-5">Product</th>
                <th className="px-8 py-5">Category</th>
                <th className="px-8 py-5">Price</th>
                <th className="px-8 py-5 text-center">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50">
              {products.map(p => (
                <tr key={p._id} className="hover:bg-[#b8926a]/5 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <img 
                        src={`https://bangle-store-server.vercel.app/uploads/${p.image}`} 
                        className="w-14 h-14 object-cover rounded-xl border border-gray-800 group-hover:border-[#b8926a]/40 transition-all" 
                        alt={p.name} 
                      />
                      <span className="text-white font-semibold tracking-wide">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-gray-400 text-sm italic">{p.category?.name || 'General'}</td>
                  <td className="px-8 py-5 text-[#b8926a] font-mono font-bold tracking-tighter text-lg">
                    PKR {p.price}
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex justify-center items-center gap-3">
                      
                      {/* --- EDIT BUTTON (Ab ye naye page par bhejega) --- */}
                      <button 
  onClick={() => {
    setEditProductId(p._id);
    setTimeout(() => {
      setView('edit-prod');
    }, 0);
  }}
  className="text-green-400 bg-green-500/10 rounded-xl p-3 hover:text-white hover:bg-green-500"
>
  <FaEdit />
</button>

                      <button 
                        onClick={() => handleDelete(p._id)}
                        className="p-3 bg-red-500/10 text-red-400 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-lg"
                      >
                        <FaTrash size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}