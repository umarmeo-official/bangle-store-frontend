import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaPlus, FaSave, FaImage, FaTag, FaMoneyBillWave } from 'react-icons/fa';

export function AddProduct() {
  const [formData, setFormData] = useState({ name: '', price: '', categoryId: '', image: null });
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios.get('https://bangle-store-server.vercel.app/api/categories/all').then(res => setCategories(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('name', formData.name);
    data.append('price', formData.price);
    data.append('categoryId', formData.categoryId);
    data.append('image', formData.image);

    try {
      await axios.post('https://bangle-store-server.vercel.app/api/products/add', data);
      alert("Bangle Item Added!");
      
      // --- RESET LOGIC START ---
      setFormData({ name: '', price: '', categoryId: '', image: null }); // State reset
      e.target.reset(); // Browser form reset (file aur select clear karne ke liye)
      // --- RESET LOGIC END ---
      
    } catch (err) { 
      alert("Error adding product"); 
    }
  };

  return (
    <div className="w-full animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-10 border-b border-gray-800 pb-6">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Add Bangle Item</h2>
          <p className="text-gray-500 text-sm mt-1">Fill in the details to list a new product in your inventory</p>
        </div>
        <div className="hidden md:block text-[#b8926a] bg-[#b8926a]/10 px-4 py-2 rounded-lg text-xs font-bold tracking-widest uppercase border border-[#b8926a]/20">
          Catalog Manager
        </div>
      </div>

      <div className="bg-[#111827] border border-gray-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-8 lg:p-12">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              <div className="space-y-2">
                <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider ml-1">Bangle Name</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"><FaTag className="text-xs"/></div>
                  <input type="text" placeholder="e.g. Traditional Gold Kara" 
                    value={formData.name} // Controlled input
                    className="w-full bg-[#0f172a] border border-gray-800 p-4 pl-12 rounded-xl text-white outline-none focus:border-[#b8926a]/50 transition-all placeholder:text-gray-700" 
                    onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider ml-1">Price (PKR)</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"><FaMoneyBillWave className="text-xs"/></div>
                  <input type="number" placeholder="5000" 
                    value={formData.price} // Controlled input
                    className="w-full bg-[#0f172a] border border-gray-800 p-4 pl-12 rounded-xl text-white outline-none focus:border-[#b8926a]/50 transition-all placeholder:text-gray-700"
                    onChange={e => setFormData({...formData, price: e.target.value})} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider ml-1">Select Category</label>
                <select 
                  value={formData.categoryId} // Controlled select
                  className="w-full bg-[#0f172a] border border-gray-800 p-4 rounded-xl text-gray-400 outline-none focus:border-[#b8926a]/50 transition-all"
                  onChange={e => setFormData({...formData, categoryId: e.target.value})}>
                  <option value="">Choose a category...</option>
                  {categories.map(cat => <option key={cat._id} value={cat._id}>{cat.name}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-gray-400 text-[10px] font-bold uppercase tracking-wider ml-1">Product Image</label>
                <div className="relative">
                  <input type="file" 
                    className="w-full bg-[#0f172a] border border-gray-800 p-3 rounded-xl text-gray-500 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#b8926a]/20 file:text-[#b8926a] file:font-bold file:text-[10px] file:uppercase hover:file:bg-[#b8926a]/30 transition-all"
                    onChange={e => setFormData({...formData, image: e.target.files[0]})} />
                </div>
              </div>

            </div>

            <div className="flex justify-start pt-6">
              <button type="submit" className="flex items-center gap-3 bg-[#b8926a] px-10 py-4 rounded-xl font-bold text-white uppercase text-xs tracking-[2px] hover:bg-[#9e6f29] transition-all shadow-lg shadow-[#b8926a]/10">
                <FaSave />
                Publish Item
              </button>
            </div>
          </form>
        </div>
        
        <div className="bg-[#1e293b]/20 px-8 py-4 border-t border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#b8926a] animate-pulse"></div>
            <span className="text-[10px] text-gray-500 uppercase tracking-widest">Inventory Sync Active</span>
          </div>
          <span className="text-[10px] text-gray-600 font-medium">Step 2 of 2: Listing Details</span>
        </div>
      </div>
    </div>
  );
}