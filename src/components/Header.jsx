import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { HeaderIcons } from './Header_Icon'; 

export const Header = ({ onSearch, cartCount }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="border-b border-[var(--border-light)] bg-[var(--border-light)] sticky top-0 z-50">
      <div className="container flex items-center justify-between h-32 mx-auto max-w-7xl px-4">

        {/* Logo */}
        <div className="flex-shrink-0 cursor-pointer">
          <img src="images/logo1.png" alt="Logo" className="h-40 w-auto object-contain" />
        </div>

        {/* Desktop Navbar */}
        <div className="hidden lg:block">
          <Navbar />
        </div>

        {/* Icons Area (Ab ye alag component hai) */}
        <div className="flex items-center gap-2">
          <HeaderIcons onSearch={onSearch} cartCount={cartCount} />

          {/* Hamburger (Sirf mobile ke liye yahan rehne den) */}
          <button className="lg:hidden ml-2" onClick={() => setIsOpen(!isOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? <path d="M6 18L18 6M6 6l12 12" strokeWidth="2" /> : <path d="M4 6h16M4 12h16M4 18h16" strokeWidth="2" />}
            </svg>
          </button>
        </div>

      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t">
          <Navbar mobile />
        </div>
      )}
    </header>
  );
};