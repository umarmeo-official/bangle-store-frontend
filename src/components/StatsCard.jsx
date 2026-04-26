import React from 'react';
import { FaGem, FaEllipsisH, FaPlus, FaBoxOpen, FaUserShield } from 'react-icons/fa';

export function DashboardContent() {
  const categories = [
    { name: 'Bridal Collection', items: 24, growth: '+12%', color: 'border-gold' },
    { name: 'Daily Wear', items: 56, growth: '+5%', color: 'border-slate-700' },
    { name: 'Premium Sets', items: 18, growth: '+8%', color: 'border-slate-700' }
  ];

  return (
    <>
      <style>
        {`
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}
      </style>

      <div className="h-screen text-slate-300 font-sans overflow-hidden flex flex-col">
        
        {/* Scrollable Container: Sirf ye scroll hoga par scroller nazar nahi aayega */}
        <div className="flex-1 overflow-y-auto pt-8 no-scrollbar">
          <div className="max-w-7xl mx-auto">
            
            {/* --- 1. Header Section --- */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
              <div>
                <h1 className="text-3xl font-light text-white tracking-tight">Executive <span className="font-bold text-[#b8926a]">Overview</span></h1>
                <p className="text-slate-500 text-sm mt-1">Monitoring Bangle Store performance and inventory</p>
              </div>
              <button className="flex items-center gap-2 bg-[#b8926a] hover:bg-[#a17d56] text-white px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-lg shadow-[#b8926a]/10">
                <FaPlus size={12} /> Add New Collection
              </button>
            </div>

            {/* --- 2. Luxury Inventory Cards --- */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {categories.map((cat, i) => (
                <div key={i} className="bg-[#0f172a] border border-slate-800 p-6 rounded-2xl hover:border-[#b8926a]/50 transition-all group">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-slate-900 rounded-xl text-[#b8926a]">
                      <FaGem size={20} />
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-md uppercase tracking-widest">
                      {cat.growth}
                    </span>
                  </div>
                  <h3 className="text-slate-400 text-xs font-bold uppercase tracking-[2px] mb-1">{cat.name}</h3>
                  <p className="text-2xl font-light text-white group-hover:text-[#b8926a] transition-colors">
                    {cat.items} <span className="text-sm text-slate-600 font-normal">Active Pieces</span>
                  </p>
                </div>
              ))}
            </div>

            {/* --- 3. Main Content Grid --- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10">
              
              {/* Recent Inventory Table */}
              <div className="lg:col-span-2 bg-[#0f172a] border border-slate-800 rounded-3xl overflow-hidden shadow-xl self-start">
                <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                  <h3 className="text-white font-semibold flex items-center gap-2">
                    <FaBoxOpen className="text-[#b8926a]" /> Latest Stock
                  </h3>
                  <button className="text-xs text-slate-500 hover:text-[#b8926a] transition-colors">View All</button>
                </div>
                
                <div className="overflow-x-auto px-6 pb-6">
                  <table className="w-full">
                    <thead>
                      <tr className="text-slate-600 text-[10px] uppercase tracking-[2px]">
                        <th className="py-6 font-black text-left">Item Name</th>
                        <th className="py-6 font-black text-left">Category</th>
                        <th className="py-6 font-black text-left">Price</th>
                        <th className="py-6 font-black text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50">
                      {[1, 2, 3, 4,].map((_, i) => (
                        <tr key={i} className="group hover:bg-slate-900/40 transition-all">
                          <td className="py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg bg-slate-800 overflow-hidden border border-slate-700">
                                <img src="https://via.placeholder.com/40" alt="bangle" className="w-full h-full object-cover opacity-80" />
                              </div>
                              <span className="text-sm font-medium text-slate-300">Zircon Gold Bangle</span>
                            </div>
                          </td>
                          <td className="py-4 text-xs text-slate-500 uppercase font-bold tracking-widest">Bridal</td>
                          <td className="py-4 text-sm font-bold text-white">PKR 18,500</td>
                          <td className="py-4 text-right">
                            <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-600 hover:text-[#b8926a]">
                              <FaEllipsisH size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* --- Quick Security & Access Section --- */}
              <div className="space-y-6">
                <div className="bg-[#b8926a] p-8 rounded-3xl text-black relative overflow-hidden group shadow-2xl shadow-[#b8926a]/20">
                   <FaUserShield className="absolute -right-4 -bottom-4 text-black/10 text-9xl transform -rotate-12" />
                   <h4 className="text-lg font-black uppercase tracking-tight mb-2">Secure Access</h4>
                   <p className="text-xs font-bold text-black/60 mb-6 leading-relaxed">Administrator role is active.</p>
                   <button className="bg-black text-white text-[10px] font-black py-2.5 px-6 rounded-full uppercase tracking-widest">
                     Security Logs
                   </button>
                </div>

                <div className="bg-[#0f172a] border border-slate-800 p-8 rounded-3xl">
                  <h4 className="text-white font-bold text-sm mb-6 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#b8926a] rounded-full"></span> System Health
                  </h4>
                  <div className="space-y-4">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Database Status</span>
                      <span className="text-emerald-400 font-bold">Online</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                      <div className="bg-emerald-400 h-full w-[95%]"></div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}