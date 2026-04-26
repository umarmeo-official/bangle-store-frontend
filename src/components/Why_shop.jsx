import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaShippingFast, FaShieldAlt, FaCreditCard, FaGem } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const trustPoints = [
  {
    id: 1,
    icon: <FaShippingFast className="text-4xl text-[#b8926a]" />,
    title: "Fast Delivery",
    description:
      "Quick & safe delivery of your beautiful bangles to your doorstep. We ensure prompt shipping across Pakistan, so you can wear your favorite designs sooner."
  },
  {
    id: 2,
    icon: <FaShieldAlt className="text-4xl text-[#b8926a]" />,
    title: "Secure Shopping",
    description:
      "100% buyer protection. Your data is safe with us, and we guarantee secure transactions for a worry-free shopping experience."
  },
  {
    id: 3,
    icon: <FaCreditCard className="text-4xl text-[#b8926a]" />,
    title: "Easy Payments",
    description:
      "Multiple payment options including Cash on Delivery (COD), bank transfers, and easy online payments for your convenience."
  },
  {
    id: 4,
    icon: <FaGem className="text-4xl text-[#b8926a]" />,
    title: "Top Quality",
    description:
      "Handcrafted, high-quality bangles designed to perfection. We ensure premium materials for lasting shine and elegance."
  }
];

export const WhyShop = () => {
  const [openCard, setOpenCard] = useState(null);
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  const toggleCard = (id) => {
    setOpenCard(openCard === id ? null : id);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean);

      // 1. Initial State: Center boxes niche, Side boxes upar
      cards.forEach((card, i) => {
        let initialY = 0;
        
        // Index 0 aur 3 (Side wale) -> Upper se niche aayenge (y: -80)
        // Index 1 aur 2 (Center wale) -> Niche se upper aayenge (y: 80)
        if (i === 0 || i === 3) {
          initialY = -140;
        } else {
          initialY = 140;
        }

        gsap.set(card, {
          opacity: 0,
          y: initialY,
          scale: 0.9,
        });
      });

      // 2. Main Animation
      gsap.to(cards, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%", // Section screen par aate hi animation shuru ho jaye
          toggleActions: "play none none none",
        },
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.2,
        ease: "power4.out", // Smoothness ke liye best ease
        stagger: 0.1, // Delay kam kar diya taake tezi se aayein
        force3D: true,
        clearProps: "all" // Hover effect ko kharab hone se bachane ke liye
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-[#dedcd7] text-black py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl md:text-5xl text-center font-serif tracking-tight text-black mb-6">
          Why Shop with<span className="text-[#b8926a]"> Bangle Store</span>
        </h2>

        <div className="h-[1px] w-70 bg-[#b8926a] mx-auto mb-16"></div>

        {/* Tabdeeli Yahan hai: 'items-start' add kiya hai */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">

          {trustPoints.map((point, index) => (

            <div
              key={point.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className="bg-[#FAF9F6] p-8 rounded-2xl shadow-lg cursor-pointer transition-all duration-300 hover:shadow-2xl border border-gray-100 will-change-transform"
              onClick={() => toggleCard(point.id)}
            >

              <div className="flex flex-col items-center text-center">

                <div className="mb-6 p-4 bg-[#FEF8F0] rounded-full">
                  {point.icon}
                </div>

                <h3 className="text-2xl font-semibold mb-4 text-gray-800">
                  {point.title}
                </h3>

                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openCard === point.id ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {point.description}
                  </p>
                </div>

                <span className={`text-[#b8926a] text-sm mt-4 font-medium transition-transform duration-300 ${openCard === point.id ? 'rotate-180' : ''}`}>
                  {openCard === point.id ? '▲ Close' : '▼ Read More'}
                </span>

              </div>

            </div>

          ))}

        </div>
      </div>
    </div>
  );
};