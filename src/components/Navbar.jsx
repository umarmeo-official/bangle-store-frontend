import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Navbar = ({ mobile }) => {
  const [activeNav, setActiveNav] = useState('HOME');

  const navLinks = [
    { name: 'HOME', id: 'home' },
    { name: 'PRODUCTS', id: 'products' },
    { name: 'ABOUT', id: 'about' },
    { name: 'BLOG', id: 'blog' },
    { name: 'CONTACT', id: 'contact' },
  ];

  // 2. Scroll ke sath automatic active change karne ka logic
  useEffect(() => {
    navLinks.forEach((link) => {
      ScrollTrigger.create({
        trigger: `#${link.id}`,
        start: "top 30%", // Jab section top se 30% niche ho
        end: "bottom 30%",
        onEnter: () => setActiveNav(link.name),
        onEnterBack: () => setActiveNav(link.name),
      });
    });
  }, []);

  // 3. Click par smooth scroll karne ka function
  const handleScroll = (e, id, name) => {
    e.preventDefault();
    setActiveNav(name); // Click karte hi foran active color change
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Header ki height ka gap
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`${mobile ? 'flex flex-col p-4 space-y-2' : 'flex items-center gap-1'}`}>
      {navLinks.map((link) => (
        <a
          key={link.name}
          href={`#${link.id}`}
          onClick={(e) => handleScroll(e, link.id, link.name)}
          // 4. link.active ki jagah hamari state 'activeNav' check ho rahi hai
          className={`px-5 py-2.5 text-sm font-semibold tracking-wider transition-all rounded-sm
            ${activeNav === link.name 
              ? 'bg-[#e9dcc9] text-black shadow-sm' 
              : 'text-gray-800 hover:bg-[#e9dcc9] hover:text-black' 
            }`}
        >
          {link.name}
        </a>
      ))}
    </nav>
  );
};