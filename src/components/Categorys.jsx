import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaEdit, FaTrash, FaCheck, FaTimes, FaListUl } from 'react-icons/fa';

export function ShowCategory() {
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null); 
  const [editName, setEditName] = useState("");     

  useEffect(() => { fetchCats(); }, []);

  const fetchCats = async () => {
    try {
      const res = await axios.get('https://bangle-store-server.vercel.app/api/categories/all'); //
      setCategories(res.data);
    } catch (err) { console.error("Load fail:", err); }
  };

  const deleteCat = async (id) => {
    if (window.confirm("⚠️ Are you sure you want to remove this Category?")) {
      try {
        await axios.delete(`https://bangle-store-server.vercel.app/api/categories/${id}`); //
        fetchCats();
      } catch (err) { alert("Delete failed!"); }
    }
  };

  const startEdit = (cat) => {
    setEditingId(cat._id);
    setEditName(cat.name);
  };

  const saveEdit = async (id) => {
    if (!editName.trim()) return alert("Category name empty nahi ho sakta!");
    try {
      // Backend check karein ke PUT route isi URL par hai
      await axios.put(`https://bangle-store-server.vercel.app/api/categories/${id}`, { name: editName });
      setEditingId(null);
      fetchCats();
    } catch (err) {
      alert("Update fail ho gaya! Backend console check karein.");
    }
  };

  return (
    <div className="w-full animate-in fade-in duration-700">
      <div className="bg-[#111827] rounded-3xl border border-gray-800 shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-6 bg-[#1e293b]/20 border-b border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#b8926a]/10 rounded-lg text-[#b8926a]">
              <FaListUl />
            </div>
            <h3 className="text-white font-bold uppercase tracking-widest text-sm">Product Categories</h3>
          </div>
          <span className="text-[10px] text-gray-500 font-bold bg-black/20 px-3 py-1 rounded-full border border-gray-800">
            {categories.length} TOTAL
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#0f172a]/50 text-[#b8926a] text-[10px] uppercase tracking-[2px] font-bold">
              <tr>
                <th className="px-8 py-4">#</th>
                <th className="px-8 py-4">Category Name</th>
                <th className="px-8 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50">
              {categories.map((cat, index) => (
                <tr key={cat._id} className="hover:bg-[#b8926a]/5 transition-colors group">
                  <td className="px-8 py-5 text-gray-600 font-mono text-xs">{index + 1}</td>

                  <td className="px-8 py-5">
                    {editingId === cat._id ? (
                      <input
                        value={editName}
                        autoFocus
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full bg-[#0f172a] border border-[#b8926a]/50 text-white px-4 py-2 rounded-xl outline-none focus:border-[#b8926a] transition-all"
                      />
                    ) : (
                      <span className="text-gray-200 font-medium tracking-wide">{cat.name}</span>
                    )}
                  </td>

                  <td className="px-8 py-5">
                    <div className="flex justify-center gap-3">
                      {editingId === cat._id ? (
                        <>
                          <button onClick={() => saveEdit(cat._id)} className="p-2 bg-green-500/10 text-green-400 rounded-lg hover:bg-green-500 hover:text-white transition-all shadow-lg">
                            <FaCheck size={14} />
                          </button>
                          <button onClick={() => setEditingId(null)} className="p-2 bg-gray-500/10 text-gray-400 rounded-lg hover:bg-gray-500 hover:text-white transition-all">
                            <FaTimes size={14} />
                          </button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => startEdit(cat)} className="p-2 bg-blue-500/10 text-blue-400 rounded-lg hover:bg-blue-500 hover:text-white transition-all">
                            <FaEdit size={14} />
                          </button>
                          <button onClick={() => deleteCat(cat._id)} className="p-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-all">
                            <FaTrash size={14} />
                          </button>
                        </>
                      )}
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