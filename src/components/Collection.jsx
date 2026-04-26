import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const collections = [
  { id: 1, title: "Glass Bangles", description: "Elegant glass designs.", image: "/images/coll1.png" },
  { id: 2, title: "Metal Bangles", description: "Handcrafted perfection.", image: "/images/coll2.png" },
  { id: 3, title: "Heel Bangles", description: "Traditional designs.", image: "/images/coll3.png" }
];

// onCategorySelect prop Home.jsx se aa rahi hai
export const OurCollections = ({ onCategorySelect }) => {
  const containerRef = useRef(null);
  const boxesRef = useRef([]);

  useGSAP(() => {
    const boxes = boxesRef.current.filter(Boolean);

    // Initial positions: Center top se, sides bottom se
    gsap.set(boxes, {
      opacity: 0,
      y: (i) => (i === 1 ? -150 : 150), 
    });

    gsap.to(boxes, {
      opacity: 1,
      y: 0,
      duration: 0.2,
      ease: "power4.out",   
      stagger: 0.2,         
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });
  }, []);

  // Category click handler logic
  const handleCardClick = (fullTitle) => {
    const category = fullTitle.split(' ')[0]; // Example: "Glass"
    if (onCategorySelect) {
      onCategorySelect(category);
    }
  };

  return (
    <div ref={containerRef} className="bg-[#FAF9F6] text-black py-20 px-6 md:px-12">
      <h2 className="text-4xl md:text-5xl text-center pb-0 font-serif tracking-tight text-black">
        Our <span className="text-[#b8926a]">Collections</span>
      </h2>
      <div className="h-[1px] w-60 bg-[#b8926a] mx-auto mt-4"></div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 container mx-auto pt-20">
        {collections.map((item, index) => (
          <div
            key={item.id}
            ref={(el) => (boxesRef.current[index] = el)}
            onClick={() => handleCardClick(item.title)}
            // relative aur pb-12 add kiya hai taaki indicator fixed jagah par aaye
            className="group cursor-pointer relative overflow-hidden bg-white p-4 pb-12 flex flex-col items-center text-center rounded-sm shadow-lg border border-[#E0D8CC] hover:shadow-2xl hover:border-[#b8926a] transition-all duration-700"
          >
            {/* Image Section */}
            <div className="w-full h-64 mb-6 overflow-hidden flex items-center justify-center">
              <img
                src={item.image}
                alt={item.title}
                className="max-h-full object-contain transform group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Title & Description */}
            <h3 className="text-2xl font-serif mb-2 tracking-wide text-black group-hover:text-[#b8926a] transition-colors duration-500">
              {item.title}
            </h3>
            <p className="text-gray-600 font-extralight text-sm tracking-widest uppercase">
              {item.description}
            </p>

            {/* FIXED INDICATOR: Is se layout jump nahi karega */}
            <div className="absolute bottom-4 left-0 right-0 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500 ease-out">
               <span className="text-[10px] text-[#b8926a] font-bold tracking-[3px] uppercase border-b border-[#b8926a] pb-1">
                 Explore Now
               </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};