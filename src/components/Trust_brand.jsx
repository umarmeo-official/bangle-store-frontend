import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const brandLogos = [
  { id: 1, name: "Brand 1", image: "/images/logo4.png" },
  { id: 2, name: "Brand 2", image: "/images/logo2.png" },
  { id: 3, name: "Brand 3", image: "/images/logo3.png" },
  { id: 4, name: "Brand 4", image: "/images/logo4.png" },
  { id: 5, name: "Brand 5", image: "/images/logo5.png" },
  { id: 6, name: "Brand 6", image: "/images/logo6.png" },
];

export const TrustBrand = () => {
  const carouselRef = useRef(null);
  const scrollTimeline = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const carousel = carouselRef.current;
      if (!carousel) return;

      const logos = gsap.utils.toArray(carousel.children);
      const totalWidth = logos.reduce((acc, logo) => acc + logo.offsetWidth + parseInt(getComputedStyle(logo).marginRight), 0);

      logos.forEach(logo => {
        const clone = logo.cloneNode(true);
        carousel.appendChild(clone);
      });

      const allLogos = gsap.utils.toArray(carousel.children);
      gsap.set(carousel, { x: 0 });

      scrollTimeline.current = gsap.timeline({ repeat: -1, ease: "none" });
      scrollTimeline.current.to(carousel, { x: -totalWidth, duration: allLogos.length * 4 });

      const handleMouseEnter = () => scrollTimeline.current.pause();
      const handleMouseLeave = () => scrollTimeline.current.play();

      carousel.addEventListener('mouseenter', handleMouseEnter);
      carousel.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        carousel.removeEventListener('mouseenter', handleMouseEnter);
        carousel.removeEventListener('mouseleave', handleMouseLeave);
      };
    }, carouselRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[#FAF9F6] text-black py-16 md:py-20 px-4 md:px-12 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl text-center font-serif tracking-tight text-black mb-10 md:mb-12">
          Our <span className="text-[#b8926a]">Trusted Brands</span>
        </h2>
        <div className="h-[1px] w-60 md:w-70 bg-[#b8926a] mx-auto mb-12 md:mb-16"></div>

        <div className="relative w-full overflow-hidden py-6 md:py-10">
          <div ref={carouselRef} className="flex items-center whitespace-nowrap">
            {brandLogos.map(brand => (
              <div
                key={brand.id}
                className="inline-block mx-2 sm:mx-4 md:mx-6 p-4 sm:p-6 md:p-8 rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-2xl bg-[#f0ece3] border border-gray-100"
                style={{
                  minWidth: '140px',   
                  maxWidth: '220px',   
                }}
              >
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="mx-auto object-contain w-full sm:max-h-24 md:max-h-28 lg:max-h-32"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};