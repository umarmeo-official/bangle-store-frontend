import React from 'react';
import { FaHeart, FaShieldAlt, FaGlobe } from 'react-icons/fa';

export function DashboardFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto pb-6 pt-7 border-t border-gray-800/50 bg-[#0f172a]/30 backdrop-blur-xl">
      <div className="max-w-[1600px] mx-auto px-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Left Side - Copyright */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <p className="text-gray-400 text-sm font-medium tracking-wide">
              © {currentYear} <span className="text-[#b8926a] font-bold">Premium Bangle Store</span>
            </p>
            <p className="text-gray-600 text-[10px] uppercase tracking-[2px] font-bold">
              Admin Control Panel v2.0
            </p>
          </div>

          {/* Center - Status Badges */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-green-500/5 border border-green-500/10 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-green-500/80 text-[10px] font-bold uppercase tracking-wider">Server Online</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-[#b8926a]/5 border border-[#b8926a]/10 rounded-full">
              <FaShieldAlt className="text-[#b8926a] text-[10px]" />
              <span className="text-[#b8926a]/80 text-[10px] font-bold uppercase tracking-wider">Secure Access</span>
            </div>
          </div>

          {/* Right Side - Branding/Dev */}
          <div className="flex items-center gap-3 text-gray-500 text-xs font-medium">
            <span className="flex items-center gap-1.5">
              Developed with <FaHeart className="text-red-500/60 animate-bounce" /> 
              by <span className="text-white hover:text-[#b8926a] transition-colors cursor-pointer font-bold underline underline-offset-4 decoration-[#b8926a]/30">Web Dev Team</span>
            </span>
            <div className="h-4 w-[1px] bg-gray-800 mx-2"></div>
            <button className="hover:text-white transition-colors flex items-center gap-1">
              <FaGlobe size={12} /> EN
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}