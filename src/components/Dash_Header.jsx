import React, { useState } from 'react';
import { FaSearch, FaSignOutAlt, FaChevronDown, FaEnvelope, FaUserCircle, FaGem } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export function Header() {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  
  // LocalStorage se user nikalna
  const user = JSON.parse(localStorage.getItem('user'));

  // Image URL Logic jo aapki index.js ke 'uploads' folder ko handle karega
  const getImageUrl = (path) => {
    if (!path) return "https://ui-avatars.com/api/?name=Admin&background=b8926a&color=fff";
    const cleanPath = path.replace(/\\/g, '/'); // Windows slashes fix
    // Agar path mein 'uploads/' pehle se hai toh direct, warna add karein
    return cleanPath.startsWith('uploads/') 
      ? `https://bangle-store-server.vercel.app/${cleanPath}` 
      : `https://bangle-store-server.vercel.app/uploads/${cleanPath}`;
  };

  const handleLogout = () => {
    localStorage.clear(); 
    navigate('/login');
    window.location.reload(); 
  };

  return (
    <header className="h-20 bg-[#111827]/90 backdrop-blur-md border-b border-[#b8926a]/20 flex items-center justify-between px-10 sticky top-0 z-50 w-full">
      
      {/* 1. Left Side: Store Identity */}
      <div className="hidden lg:flex items-center gap- w-20">
        <div className="bg-[#b8926a]/10 p-2 rounded-lg">
          <FaGem className="text-[#b8926a] text-xl" />
        </div>
      </div>

      {/* 2. Center: Search Bar (Properly Centered) */}
      <div className="flex-1 max-w-lg mx-auto">
        <div className="relative group">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#b8926a] transition-all" />
          <input 
            type="text" 
            placeholder="Search items, orders or users..." 
            className="w-full bg-[#1f2937] border border-gray-700 py-2.5 pl-12 pr-4 rounded-xl text-sm text-white focus:outline-none focus:border-[#b8926a] transition-all placeholder:text-gray-600 shadow-sm"
          />
        </div>
      </div>
      
      {/* 3. Right Side: Admin Profile Dropdown */}
      <div className="relative">
        <div 
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center gap-3 bg-[#1f2937] p-1.5 pr-4 rounded-full border border-gray-700 cursor-pointer hover:border-[#b8926a]/50 transition-all group"
        >
          {/* Real User Image */}
          <div className="relative">
            <img 
              src={getImageUrl(user?.image)} 
              className="w-9 h-9 rounded-full border border-[#b8926a]/30 object-cover shadow-md" 
              alt="Admin" 
              onError={(e) => { e.target.src = "https://ui-avatars.com/api/?name=Admin"; }}
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#1f2937] rounded-full"></span>
          </div>

          <div className="hidden md:block">
            <p className="text-[12px] font-bold text-white tracking-wide">
              {user?.name || 'Umar Developer'}
            </p>
            <p className="text-[9px] text-[#b8926a] uppercase font-bold flex items-center gap-1">
              Admin <FaChevronDown className={`transition-transform duration-300 ${showDropdown ? 'rotate-180' : ''}`} size={7} />
            </p>
          </div>
        </div>

        {/* --- Dropdown Layout --- */}
        {showDropdown && (
          <div className="absolute right-0 mt-4 w-64 bg-[#111827] border border-gray-800 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Header Info Section */}
            <div className="p-5 bg-gradient-to-b from-[#1f2937] to-[#111827] border-b border-gray-800 flex flex-col items-center text-center">
               <img 
                src={getImageUrl(user?.image)} 
                className="w-16 h-16 rounded-full border-2 border-[#b8926a]/30 object-cover mb-3 shadow-lg" 
                alt="Profile" 
              />
              <h4 className="text-white font-bold text-sm tracking-wide">{user?.name}</h4>
              <p className="text-gray-500 text-[10px] flex items-center gap-1.5 mt-1">
                <FaEnvelope size={10} className="text-[#b8926a]" /> {user?.email}
              </p>
            </div>

            {/* Actions Section */}
            <div className="p-2">
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-xl transition-all text-xs">
                <FaUserCircle className="text-[#b8926a]" size={14} /> My Profile
              </button>
              
              <div className="h-[1px] bg-gray-800 my-1 mx-3"></div>

              <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all text-xs font-bold uppercase tracking-[1px]"
              >
                <FaSignOutAlt size={14} /> Logout
              </button>
            </div>
          </div>
        )}
      </div>

    </header>
  );
}