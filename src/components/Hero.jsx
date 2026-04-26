import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const backgroundImage = "/images/bg.jpeg"; 

const slides = [
  {
    id: 1,
    title: "Timeless",
    titleBold: "Craftsmanship",
    subtitle: "Exclusive Collections",
    bangleImage: "/images/slider1.png", 
    buttonText: "SHOP NOW"
  },
  {
    id: 2,
    title: "Gold",
    titleBold: "Bangles Set",
    subtitle: "Handcrafted Perfection",
    bangleImage: "/images/slider2.png",
    buttonText: "VIEW COLLECTION"
  },
  {
    id: 3,
    title: "Silver",
    titleBold: "Heritage",
    subtitle: "Traditional Designs",
    bangleImage: "/images/slider3.png",
    buttonText: "EXPLORE"
  }
];

export const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const textTitleRef = useRef(null);
  const textSubRef = useRef(null);
  const btnRef = useRef(null);
  const imageRef = useRef(null);
  const tl = useRef(null); 

  useGSAP(() => {
    gsap.set(imageRef.current, { transformPerspective: 1000 });
    
    tl.current = gsap.timeline();

    tl.current
      .fromTo(
        textTitleRef.current,
        { opacity: 0, y: 100, rotationX: -10 },
        { opacity: 1, y: 0, rotationX: 0, duration: 1, ease: "power3.out" }
      )
      .fromTo(
        textSubRef.current,
        { opacity: 0, y: 90 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.7"
      )
      .fromTo(
        btnRef.current,
        { opacity: 0, y: 120 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        "-=0.6"
      )
      .fromTo(
        imageRef.current,
        { 
          opacity: 0,
          y: 700,
          rotationY: -45,
          rotationX: 10,
          scale: 0.7
        },
        { 
          opacity: 1,
          y: 0,
          rotationY: 0,
          rotationX: 0,
          scale: 1,
          duration: 1.8,
          ease: "back.out(1.5)"
        },
        "-=1.5"
      );

  }, [currentSlide]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 8000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[85vh] md:h-[83vh] overflow-hidden bg-black">
      
      {/* Background Image */}
      <img
        src={backgroundImage}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10"></div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 md:px-12 h-auto pt-10 md:pt-25 flex items-center">
        
        <div className="grid grid-cols-1  md:grid-cols-12 gap-10 items-center w-full">
          
          {/* Text Section */}
          <div
            className="md:col-span-5 text-white flex flex-col 
                       items-center md:items-start 
                       text-center md:text-left 
                       gap-4 z-20"
                       
          >
            <div ref={textTitleRef} className="overflow-hidden">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif tracking-tighter leading-none mb-3">
                {slides[currentSlide].title} <br />
                <span className="font-light tracking-widest text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#E0D8CC]">
                  {slides[currentSlide].titleBold}
                </span>
              </h1>
            </div>

            <div ref={textSubRef} className="overflow-hidden">
              <p className="text-xs md:text-sm tracking-[0.4em] text-gray-300 font-extralight uppercase mb-4">
                {slides[currentSlide].subtitle}
              </p>
            </div>

            <div ref={btnRef} className="overflow-hidden">
              <button className="bg-[#b8926a] text-white px-8 md:px-10 py-3 md:py-4 text-xs font-semibold tracking-widest rounded-none hover:bg-[#8e6f4e] transition-all duration-300 uppercase shadow-lg">
                {slides[currentSlide].buttonText}
              </button>
            </div>
          </div>

          {/* Image Section */}
          <div
            className="md:col-span-7 flex justify-center md:justify-end 
                       items-center z-20 h-full"
          >
            <img
              ref={imageRef}
              src={slides[currentSlide].bangleImage}
              alt="Bangle"
              className="object-contain drop-shadow-2xl 
                         max-h-[350px] sm:max-h-[450px] md:max-h-[550px] lg:max-h-full"
              style={{ transformStyle: "preserve-3d" }}
            />
          </div>

        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-0.5 rounded-full transition-all duration-500 
              ${index === currentSlide 
                ? 'w-20 bg-[#b8926a]' 
                : 'w-10 bg-white/30'
              }`}
          />
        ))}
      </div>
    </div>
  );
};