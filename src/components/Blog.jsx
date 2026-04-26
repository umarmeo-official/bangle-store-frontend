import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const blogPosts = [
  {
    title: "The Timeless Allure of Kundan Jewelry",
    excerpt: "Discover the history and craftsmanship behind India's most beloved bridal jewelry.",
    image: "/images/img1.jpeg", 
    date: "Feb 25, 2026"
  },
  {
    title: "How to Care for Your Handmade Bangles",
    excerpt: "Expert tips on maintaining the shine and integrity of your precious metal sets.",
    image: "/images/img2.jpeg",
    date: "Feb 20, 2026"
  },
  {
    title: "Styling Jewelry for Modern Occasions",
    excerpt: "Blending traditional artistry with contemporary fashion for a stunning look.",
    image: "/images/img3.jpeg",
    date: "Feb 15, 2026"
  }
];

export const Blog = () => {
  const container = useRef();
  const headingRef = useRef();
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current = cardsRef.current.filter(Boolean);

      // --- Initial State ---
      gsap.set(cardsRef.current, {
        opacity: 0,
        y: i => i === 1 ? 120 : -120, // Center from bottom, sides from top
        rotationX: i => i === 1 ? -10 : 10,
        scale: 0.95,
        force3D: true,
        transformOrigin: "center center",
      });

      gsap.set(headingRef.current, { opacity: 0, y: -30, force3D: true });

      // --- Timeline ---
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        }
      });

      // Heading Animation
      tl.to(headingRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out"
      });

      // Cards Animation
      tl.to(cardsRef.current, {
        opacity: 1,
        y: 0,
        rotationX: 0,
        scale: 1,
        duration: 1.2,
        stagger: 0.2, // Smooth sequence
        ease: "power3.out"
      }, "-=0.5"); // overlap with heading
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={container} className="bg-[#dedcd7] text-black py-24 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div ref={headingRef} className="text-center mb-16">
          
          <h2 className="text-4xl md:text-5xl font-serif tracking-tight text-black">
              Our <span className="text-[#b8926a]">Blog</span>
            </h2>
          <div className="h-[1px] w-25 bg-[#836b48] mx-auto mt-6"></div>
        </div>

        {/* Blog Grid */}
        <div className="grid lg:grid-cols-3 gap-10">
          {blogPosts.map((post, index) => (
            <div 
              key={index} 
              ref={el => cardsRef.current[index] = el}
              className="group bg-[#FAF9F6] border border-gray-100 hover:shadow-xl transition-all duration-500 overflow-hidden"
              style={{ willChange: "transform, opacity" }}
            >
              <div className="overflow-hidden h-64">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              <div className="p-8 flex flex-col items-center lg:items-start text-center lg:text-left">
                <p className="text-xs font-semibold text-[#b8926a] tracking-wider mb-2">
                  {post.date}
                </p>
                <h3 className="text-2xl font-serif mb-4 leading-snug group-hover:text-[#b8926a] transition-colors duration-300">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {post.excerpt}
                </p>
                <a href="#" className="text-sm font-bold uppercase tracking-widest text-black hover:text-[#b8926a] transition-colors flex items-center gap-2">
                  Read More 
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};