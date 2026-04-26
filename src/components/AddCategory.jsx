import React, { useState } from 'react';
import axios from 'axios';
import { FaPlus, FaSave } from 'react-icons/fa'; // Only essential icons

export function AddCategory() {
  const [name, setName] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return alert("Meharbani karke naam likhein!");
    
    try {
      const res = await axios.post('https://bangle-store-server.vercel.app/api/categories/add', { name });
      alert(res.data.message);
      setName('');
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Server se rabta nahi ho pa raha!";
      alert(errorMsg);
    }
  };

  return (
    <div className="w-full animate-in fade-in duration-500">
      {/* Header Section - Minimalist */}
      <div className="flex justify-between items-end mb-10 border-b border-gray-800 pb-6">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Create Category</h2>
          <p className="text-gray-500 text-sm mt-1">Add a new segment to your bangle collection</p>
        </div>
        <div className="text-[#b8926a] bg-[#b8926a]/10 px-4 py-2 rounded-lg text-xs font-bold tracking-widest uppercase border border-[#b8926a]/20">
          Inventory v1.0
        </div>
      </div>

      {/* Main Form Card - Professional Width */}
      <div className="bg-[#111827] border border-gray-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-8 lg:p-12">
          <form onSubmit={handleSubmit} className="max-w-3xl space-y-8">
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <label className="text-gray-400 text-xs font-semibold uppercase tracking-wider ml-1">
                  Category Designation
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600">
                    <FaPlus className="text-xs" />
                  </div>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Bridal Collection"
                    className="w-full bg-[#0f172a] border border-gray-800 p-4 pl-12 rounded-xl text-white outline-none focus:border-[#b8926a]/50 transition-all placeholder:text-gray-700"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-start pt-4">
              <button className="flex items-center gap-3 bg-[#b8926a] px-10 py-4 rounded-xl font-bold text-white uppercase text-xs tracking-[2px] hover:bg-[#9e6f29] transition-all shadow-lg shadow-[#b8926a]/10">
                <FaSave />
                Confirm & Save
              </button>
            </div>
          </form>
        </div>
        
        {/* Subtle Footer Accent */}
        <div className="bg-[#1e293b]/20 px-8 py-4 border-t border-gray-800 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest font-medium">System Ready</span>
        </div>
      </div>
    </div>
  );
}