import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // 1. Context import kiya

export const HeaderIcons = ({ onSearch }) => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  
  // 2. Context se cartItems nikal liye
  const { cartItems } = useCart(); 

  // 3. Total quantity calculate karein (taake accurate number dikhe)
  const totalItems = cartItems.reduce((total, item) => total + (item.quantity || 1), 0);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchTerm);
      setShowSearch(false);
      setSearchTerm("");
    }
  };

  return (
    <div className="flex items-center gap-1.5 relative">
      
      {/* Search Input Area */}
      <div 
        className={`absolute top-[40px] right-0 transition-all duration-500 ease-in-out origin-right z-[100]
          ${showSearch ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0 pointer-events-none'}`}
      >
        <form 
          onSubmit={handleSearchSubmit}
          className="flex items-center bg-white/90 backdrop-blur-md border border-[#b8926a]/30 shadow-2xl rounded-full px-4 py-2 w-[250px]"
        >
          <input 
            autoFocus={showSearch}
            type="text" 
            placeholder="Search premium bangles..." 
            className="bg-transparent w-full text-sm outline-none placeholder:text-gray-400 font-light italic"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="text-[#b8926a]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </form>
      </div>

      {/* 1. Search Icon */}
      <button 
        onClick={() => setShowSearch(!showSearch)} 
        className={`transition-colors p-1.5 rounded-full ${showSearch ? 'bg-[#e9dcc9] text-black' : 'text-gray-800 hover:text-[#b8926a]'}`}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </button>

      {/* 2. Admin Icon */}
      <button 
        onClick={() => navigate('/login')}
        className="text-gray-800 hover:text-[#b8926a] transition-colors p-1.5"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      </button>

      {/* 3. Cart Icon with Real-time Badge */}
      <button 
        onClick={() => navigate('/cart')}
        className="relative text-gray-800 hover:text-[#b8926a] transition-colors p-1.5"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        
        {/* --- YAHAN BADGE LOGIC HAI --- */}
        {totalItems > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-[#b8926a] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold border-2 border-white shadow-sm animate-in fade-in zoom-in duration-300">
            {totalItems}
          </span>
        )}
      </button>

    </div>
  );
};