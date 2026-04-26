import React from 'react';
import { 
  FaThLarge, 
  FaPlusCircle, 
  FaFolderOpen, 
  FaGem, 
  FaShoppingBag, 
  FaBoxOpen, 
  FaUsers, 
  FaCog 
} from 'react-icons/fa';

export function Sidebar({ setView, activeView }) {
  const menu = [
    {
      group: "MAIN",
      items: [
        { name: 'Dashboard', slug: 'stats', icon: <FaThLarge /> },
      ]
    },
    {
      group: "INVENTORY",
      items: [
        { name: 'Add Category', slug: 'add-cat', icon: <FaPlusCircle /> },
        { name: 'Categories', slug: 'show-cat', icon: <FaFolderOpen /> },
        { name: 'Add Product', slug: 'add-prod', icon: <FaGem /> },
        { name: 'Products', slug: 'show-prod', icon: <FaShoppingBag /> },
      ]
    },
    {
      group: "SALES & USERS",
      items: [
        { name: 'Orders', slug: 'orders', icon: <FaBoxOpen /> },
        { name: 'Customers', slug: 'users', icon: <FaUsers /> },
      ]
    }
  ];

  return (
    <div className="w-72 bg-[#111827] h-screen border-r border-[#b8926a]/20 flex flex-col shadow-2xl sticky top-0 font-sans ">
      {/* Scrollbar Chupanay ke liye CSS */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <div className="p-8 text-center border-b border-gray-800">
        <h2 className="text-2xl font-light tracking-[0.1em] text-white">
          Bangles<span className="font-bold text-[#b8926a]">Store</span>
        </h2>
        <p className="text-[10px] text-gray-500 uppercase tracking-[4px] mt-2 text-center">Admin Panel</p>
      </div>

      {/* 'no-scrollbar' class add ki hai */}
      <div className="flex-1 overflow-y-auto p-4 space-y-8 mt-4 no-scrollbar">
        {menu.map((section, idx) => (
          <div key={idx}>
            <p className="text-[10px] text-gray-600 font-bold tracking-[3px] mb-4 px-4 uppercase italic">
              {section.group}
            </p>
            <nav className="space-y-2">
              {section.items.map((item) => (
                <button
                  key={item.slug}
                  onClick={() => setView(item.slug)}
                  className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl transition-all duration-300 ${
                    activeView === item.slug 
                    ? 'bg-[#b8926a] text-white shadow-lg shadow-[#b8926a]/20' 
                    : 'text-gray-400 hover:bg-gray-800/50 hover:text-[#b8926a]'
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-sm font-semibold tracking-wide uppercase">{item.name}</span>
                </button>
              ))}
            </nav>
          </div>
        ))}
      </div>

      <div className="p-6 border-t border-gray-800">
        <button onClick={() => setView('settings')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-colors ${activeView === 'settings' ? 'text-[#b8926a]' : 'text-gray-500 hover:text-white'}`}>
          <FaCog className="text-xl" /> <span className="text-xs font-bold uppercase tracking-widest">Settings</span>
        </button>
      </div>
    </div>
  );
}