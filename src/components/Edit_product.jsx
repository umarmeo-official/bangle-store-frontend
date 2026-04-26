import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaSave, FaArrowLeft, FaTag, FaMoneyBillWave, FaEdit, FaCloudUploadAlt } from 'react-icons/fa';

// Props receive karein
export function EditProduct({ productId, setView }) {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({ name: '', price: '', categoryId: '', image: null });
  const [oldImage, setOldImage] = useState("");
  const [loading, setLoading] = useState(false);


useEffect(() => {
  console.log("Product ID:", productId);
}, [productId]);


  useEffect(() => {

    // Categories load karein
    axios.get('https://bangle-store-server.vercel.app/api/categories/all').then(res => setCategories(res.data));
    
    // Data load karein agar ID hai
    if (productId) {
      setLoading(true);
      axios.get(`https://bangle-store-server.vercel.app/api/products/${productId}`).then(res => {
        setFormData({
          name: res.data.name,
          price: res.data.price,
          categoryId: res.data.category?._id || res.data.category,
          image: null
        });
        setOldImage(res.data.image);
        setLoading(false);
      }).catch(err => {
        console.error("Data fetch error:", err);
        setLoading(false);
      });
    }
  }, [productId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!formData.categoryId) return alert("Please select a category");
    
    const data = new FormData();
    data.append('name', formData.name);
    data.append('price', formData.price);
    data.append('categoryId', formData.categoryId);
    if (formData.image) data.append('image', formData.image); 

    try {
      await axios.put(`https://bangle-store-server.vercel.app/api/products/${productId}`, data);
      alert("🎉 Bangle Updated Successfully!");
      setView('show-prod'); // Wapis inventory par bhej dein
    } catch (err) {
      alert("❌ Update failed! Backend check karein.");
    }
  };

  if (loading) return <div className="text-center text-gray-500 pt-20">Loading Bangle Details...</div>

  return (
    // 1. W-FULL layout aur animation
    <div className="w-full animate-in fade-in duration-700">
      
      {/* 2. Professional Header - Add Product jaisa */}
      <div className="bg-[#111827] rounded-3xl border border-gray-800 shadow-2xl overflow-hidden mb-8">
        <div className="p-8 border-b border-gray-800 bg-[#1e293b]/20 flex items-center gap-4">
          <div className="p-3 bg-[#b8926a]/10 rounded-xl text-[#b8926a]">
            <FaEdit size={20} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Update <span className="text-[#b8926a]">Bangle Listing</span></h2>
            <p className="text-gray-500 text-xs mt-1 uppercase tracking-widest font-bold">Modify product details & image</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-10">
          {/* Inputs Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            
            {/* Name */}
            <div className="space-y-2">
              <label className="text-gray-400 text-[10px] font-bold uppercase tracking-widest ml-1">Bangle Name</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"><FaTag /></div>
                <input type="text" value={formData.name} required
                  className="w-full bg-[#0f172a] border border-gray-800 p-4 pl-12 rounded-xl text-white outline-none focus:border-[#b8926a] transition-all placeholder:text-gray-700"
                  placeholder="e.g., Kundan Gold Bangle"
                  onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
            </div>

            {/* Price */}
            <div className="space-y-2">
              <label className="text-gray-400 text-[10px] font-bold uppercase tracking-widest ml-1">Price (PKR)</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"><FaMoneyBillWave /></div>
                <input type="number" value={formData.price} required
                  className="w-full bg-[#0f172a] border border-gray-800 p-4 pl-12 rounded-xl text-white outline-none focus:border-[#b8926a] transition-all placeholder:text-gray-700"
                  placeholder="e.g., 25000"
                  onChange={e => setFormData({...formData, price: e.target.value})} />
              </div>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="text-gray-400 text-[10px] font-bold uppercase tracking-widest ml-1">Category</label>
              <select value={formData.categoryId} required
                className="w-full bg-[#0f172a] border border-gray-800 p-4 rounded-xl text-gray-400 outline-none focus:border-[#b8926a] transition-all appearance-none"
                onChange={e => setFormData({...formData, categoryId: e.target.value})}>
                <option value="">Select Category</option>
                {categories.map(cat => <option key={cat._id} value={cat._id}>{cat.name}</option>)}
              </select>
            </div>

            {/* Image Upload Section */}
            <div className="space-y-2">
              <label className="text-gray-400 text-[10px] font-bold uppercase tracking-widest ml-1">Product Image</label>
              <div className="grid grid-cols-[auto,1fr] gap-4 bg-[#0f172a] p-3 rounded-xl border border-gray-800 items-center">
                {/* Preview Window */}
                <div className="relative w-20 h-20 rounded-lg overflow-hidden border border-gray-700 group">
                  <img 
                    src={formData.image ? URL.createObjectURL(formData.image) : `https://bangle-store-server.vercel.app/uploads/${oldImage}`} 
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
                    alt="Preview" 
                  />
                  {!formData.image && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-[8px] text-[#b8926a] font-bold uppercase">Current</div>
                  )}
                </div>
                
                {/* Upload Button */}
                <div className="relative">
                  <input type="file" id="file-upload" accept="image/*"
                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                    onChange={e => setFormData({...formData, image: e.target.files[0]})} />
                  <label htmlFor="file-upload" className="w-full flex items-center justify-center gap-3 bg-gray-800/40 hover:bg-gray-800 py-3 rounded-lg text-gray-400 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border border-gray-700/50">
                    <FaCloudUploadAlt size={16} />
                    {formData.image ? "Change Selected" : "Upload New Image"}
                  </label>
                  <p className="text-[9px] text-gray-600 mt-2 pl-1">Leave empty to keep current image</p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Bottom Actions - Left par Back, Right par Update */}
          <div className="pt-10 border-t border-gray-800/60 flex justify-between items-center gap-4">
            
            {/* Back Button (Left) - setView use kiya hai */}
            <button 
              type="button"
              onClick={() => setView('show-prod')} 
              className="flex items-center gap-2.5 text-gray-500 hover:text-white transition-all text-xs font-bold uppercase tracking-[2px] bg-gray-800/30 px-6 py-3.5 rounded-xl border border-gray-700/50"
            >
              <FaArrowLeft /> Back to Inventory
            </button>

            {/* Update Button (Right) */}
            <button type="submit" className="bg-[#b8926a] px-10 py-4 rounded-xl font-bold text-white uppercase text-xs tracking-[3px] hover:bg-[#a07d56] transition-all shadow-xl shadow-[#b8926a]/15 flex items-center gap-3 active:scale-95">
              <FaSave /> Update Bangle Listing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}