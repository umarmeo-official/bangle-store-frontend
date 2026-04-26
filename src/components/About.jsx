import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const About = () => {
  const container = useRef();
  const sectionHeadingRef = useRef();
  const textRef = useRef();
  const imageRef = useRef();

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 70%",
        toggleActions: "play none none none"
      }
    });

    tl.from(sectionHeadingRef.current, {
      opacity: 0,
      y: -70,
      duration: 1,
      ease: "power3.out"
    })
    .from(imageRef.current, {
      opacity: 0,
      x: -70,
      duration: 1,
      ease: "power3.out"
    }, "-=0.5")
    .from(textRef.current, {
      opacity: 0,
      y: 30,
      duration: 0.8,
    }, "-=0.7");
  }, { scope: container });

  return (
    <div ref={container} className="bg-[#FAF9F6] text-black py-24 px-6 md:px-16 overflow-hidden">
      
      {/* Section Heading */}
      <div ref={sectionHeadingRef} className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif tracking-tight text-black">
              About <span className="text-[#b8926a]">us</span>
            </h2>
        <div className="h-[1px] w-30 bg-[#b8926a] mx-auto mt-4"></div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
        
        {/* Image */}
        <div ref={imageRef} className="relative h-[400px] md:h-[550px] w-full overflow-hidden group shadow-2xl border border-gray-100">
          <img 
            src="/images/about.jpg" 
            alt="Luxury Bangles Artisan"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
        </div>

        {/* Text Content */}
        <div 
          ref={textRef} 
          className="flex flex-col justify-center items-center lg:items-start text-center lg:text-left"
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#b8926a] mb-4">
            The Art of Heritage
          </p>
          <h3 className="text-4xl xl:text-6xl lg:text-5xl sm:text-5xl  font-serif tracking-tight mb-8 leading-[1.1]">
            Crafting <span className="italic text-[#b8926a]">Elegance</span> <br /> Since 1995.
          </h3>
          
          <div className="space-y-16 text-gray-600 leading-relaxed text-lg">
            <p>
              At <strong className="text-black font-semibold">[Brand Name]</strong>, we believe jewelry is more than an accessory; it is an expression of emotion. Every <strong>handmade</strong> piece reflects hours of dedication and the hidden soul of our master artisans.
            </p>
            <p className="mb-10">
              Working with Gold, Silver, and premium metals, we bring you authentic designs that elevate every occasion into a cherished memory.
            </p>
            
            <button className="bg-[#b8926a] text-white px-12 py-4 text-xs uppercase tracking-widest font-bold hover:bg-[#8e6f4e] transition-all duration-500 shadow-lg">
              Discover Our Collection
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};