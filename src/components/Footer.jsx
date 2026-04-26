import React from 'react';
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa';

export const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300 py-16 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center md:text-center lg:text-left">
        
        {/* --- Brand Description --- */}
        <div className="md:col-span-1">
          <h2 className="text-3xl font-serif text-white mb-4">
            Bangle <span className="text-[#b8926a]">Store</span>
          </h2>
          <p className="text-sm leading-relaxed mb-6">
            Handcrafted elegance for every occasion. Discover our premium collection of bangles designed to add sparkle to your life.
          </p>
          <div className="flex justify-center md:justify-center lg:justify-start space-x-4">
            <a href="#" className="p-3 bg-[#b8926a] rounded-[10px] text-white hover:bg-[#a37f57] transition-all"><FaFacebookF /></a>
            <a href="#" className="p-3 bg-[#b8926a] rounded-[10px] text-white hover:bg-[#a37f57] transition-all"><FaInstagram /></a>
            <a href="#" className="p-3 bg-[#b8926a] rounded-[10px] text-white hover:bg-[#a37f57] transition-all"><FaWhatsapp /></a>
          </div>
        </div>

        {/* --- Quick Links --- */}
        <div>
          <h3 className="text-lg font-semibold text-[#e9dcc9] mb-5">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-[#b8926a] transition-all">New Arrivals</a></li>
            <li><a href="#" className="hover:text-[#b8926a] transition-all">Best Sellers</a></li>
            <li><a href="#" className="hover:text-[#b8926a] transition-all">Bridal Collection</a></li>
            <li><a href="#" className="hover:text-[#b8926a] transition-all">Sale</a></li>
          </ul>
        </div>

        {/* --- Information --- */}
        <div>
          <h3 className="text-lg font-semibold text-[#e9dcc9] mb-5">Information</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-[#b8926a] transition-all">About Us</a></li>
            <li><a href="#" className="hover:text-[#b8926a] transition-all">Contact Us</a></li>
            <li><a href="#" className="hover:text-[#b8926a] transition-all">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-[#b8926a] transition-all">Return Policy</a></li>
          </ul>
        </div>

        {/* --- Newsletter --- */}
        <div>
          <h3 className="text-lg font-semibold text-[#e9dcc9] mb-5">Newsletter</h3>
          <p className="text-sm mb-4">Subscribe for exclusive designs and offers.</p>
          <form className="flex flex-col space-y-3">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="p-3 bg-gray-800 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#b8926a]"
            />
            <button 
              type="submit" 
              className="p-3 bg-[#b8926a] text-white hover:bg-[#a37f57] rounded-lg text-sm font-semibold transition-all"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* --- Bottom Bar --- */}
      <div className="max-w-7xl mx-auto border-t border-gray-800 mt-12 pt-8 text-center text-xs text-[#e9dcc9]">
        &copy; {new Date().getFullYear()} Bangle Store. All rights reserved. Designed for Umar.
      </div>
    </footer>
  );
};