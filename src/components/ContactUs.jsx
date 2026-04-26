import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const ContactUs = () => {
  const container = useRef();

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 75%",
        toggleActions: "play none none none",
      }
    });

    tl.from(".contact-title", { y: -50, opacity: 0, duration: 1, ease: "power4.out" })
      .from(".contact-info", { x: -50, opacity: 0, duration: 1, ease: "power4.out" }, "-=0.6")
      .from(".contact-form", { x: 50, opacity: 0, duration: 1, ease: "power4.out" }, "-=1");
  }, { scope: container });

  return (
    <div ref={container} className="bg-[#FAF9F6] py-24 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        <div className="contact-title text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-center font-serif tracking-tight text-black mb-6">
            Contact<span className="text-[#b8926a]"> US</span>
          </h2>
          <div className="h-[1px] w-20 bg-[#b8926a] mx-auto mb-16"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Side: Contact Info - Responsive Alignment */}
          <div className="contact-info flex flex-col md:flex-row lg:flex-col gap-10 lg:space-y-10 md:justify-between lg:justify-start text-center lg:text-left">
            <div className="flex-1">
              <h3 className="text-2xl font-serif mb-4 uppercase">Visit Our Studio</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                Jamshoro, Sindh, Pakistan<br />
                University of Sindh Road, District Jamshoro.
              </p>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-serif mb-4 uppercase">Direct Contact</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                Email: info@u_nexora.com<br />
                Phone: +92 3XX XXXXXXX
              </p>
            </div>
          </div>

          {/* Right Side: Contact Form - Responsive Grid & Text */}
          <form className="contact-form space-y-6 text-center lg:text-left">
            {/* 768px (md) se niche single column, usse upar 2 columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" placeholder="Full Name" className="w-full border-b border-gray-300 py-3 focus:border-[#b8926a] outline-none transition-colors bg-transparent placeholder:text-center lg:placeholder:text-left" />
              <input type="email" placeholder="Email Address" className="w-full border-b border-gray-300 py-3 focus:border-[#b8926a] outline-none transition-colors bg-transparent placeholder:text-center lg:placeholder:text-left" />
            </div>
            <input type="text" placeholder="Subject" className="w-full border-b border-gray-300 py-3 focus:border-[#b8926a] outline-none transition-colors bg-transparent placeholder:text-center lg:placeholder:text-left" />
            <textarea placeholder="Your Message" rows="4" className="w-full border-b border-gray-300 py-3 focus:border-[#b8926a] outline-none transition-colors bg-transparent resize-none placeholder:text-center lg:placeholder:text-left"></textarea>
            
            <button className="bg-[#b8926a] text-white px-10 py-4 text-[10px] font-bold uppercase tracking-[3px] hover:bg-black transition-all duration-500 shadow-xl w-full md:w-auto">
              Send Message
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};