import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; 
import axios from 'axios';
import { useCart } from '../context/CartContext';

import { Footer } from '../components/Footer';
import { TrustBrand } from '../components/Trust_brand';
import { WhyShop } from '../components/Why_shop';

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`https://bangle-store-server.vercel.app/api/products/${id}`);
        setProduct(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching product:", err);
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-[#FAF9F6]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-t-2 border-[#b8926a] rounded-full animate-spin"></div>
        <div className="text-[#b8926a] font-serif tracking-[4px] text-xs uppercase text-center">Loading Luxury...</div>
      </div>
    </div>
  );
  
  if (!product) return <div className="h-screen flex items-center justify-center italic">Product Not Found</div>;

  return (
    <div className="bg-[#FAF9F6] min-h-screen font-sans antialiased">
      
      <div className="container mx-auto px-4 md:px-10 py-10 md:py-20">
        
        {/* PREMIUM BACK BUTTON - Centered on Mobile */}
        <div className="mb-8 md:mb-12">
          <button 
            onClick={() => navigate(-1)} 
            className="group flex items-center gap-3 text-[11px] uppercase bg-[#e9dcc9] p-2 tracking-[3px] text-black/60 hover:text-black transition-all duration-300"
          >
            <div className="w-8 h-[1px] bg-black/20 group-hover:w-12 group-hover:bg-[#b8926a] transition-all duration-500"></div>
            Return to Collection
          </button>
        </div>

        {/* RESPONSIVE LAYOUT: 768px se niche sab kuch Block/Center hoga */}
        <div className="flex flex-col md:flex-row gap-10 lg:gap-24 items-center md:items-start text-center md:text-left">
          
          {/* Top / Left: Product Image */}
          <div className="w-full md:w-1/2">
            {/* Padding kam kar di 'p-3' karke, taake white space kam ho jaye */}
            <div className="bg-white p-3 md:p-6 border border-[#E0D8CC]/50 shadow-sm relative group overflow-hidden">
              <div className="absolute top-4 left-4 z-10 bg-black text-white text-[7px] tracking-[2px] px-2 py-1 uppercase">
                Limited Edition
              </div>
              
              <img 
                src={`https://bangle-store-server.vercel.app/uploads/${product.image}`} 
                alt={product.name} 
                className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-contain transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
          </div>

          {/* Bottom / Right: Product Info */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start space-y-8 py-4">
            
            <div className="space-y-3 w-full">
              <p className="text-[#b8926a] uppercase tracking-[5px] text-[10px] font-bold">
                {product.category?.name || "The Royal Collection"}
              </p>
              <h1 className="text-2xl sm:text-3xl md:text-5xl font-serif text-black uppercase leading-tight tracking-tight px-4 md:px-0">
                {product.name}
              </h1>
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
              <p className="text-2xl md:text-3xl font-light text-black tracking-wider">
                PKR {Number(product.price).toLocaleString()}
              </p>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest italic">Incl. all taxes</span>
            </div>

            <div className="w-24 h-[1px] bg-[#b8926a]"></div>

            <p className="text-gray-600 leading-relaxed text-sm md:text-base font-light italic max-w-md px-4 md:px-0">
              "{product.description || "Indulge in the elegance of handcrafted jewelry, designed for your most precious moments."}"
            </p>

            {/* ACTION BUTTON - Full width on Mobile */}
            <div className="w-full pt-4 px-4 md:px-0">
              <button 
                onClick={() => addToCart(product)}
                className="relative overflow-hidden group bg-black text-white w-full md:w-auto px-16 py-5 text-[11px] uppercase tracking-[4px] font-bold transition-all duration-500"
              >
                <span className="relative z-10">Add to Card</span>
                <div className="absolute inset-0 bg-[#b8926a] translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              </button>
            </div>

            {/* PRODUCT HIGHLIGHTS - Centered on Mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-10 border-t border-[#E0D8CC]/30 w-full">
               <div className="flex flex-col items-center md:items-start gap-1">
                  <span className="text-black text-[10px] uppercase tracking-widest font-bold font-serif">Availability</span>
                  <span className="text-gray-500 text-[10px] uppercase tracking-widest flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> In Stock
                  </span>
               </div>
               <div className="flex flex-col items-center md:items-start gap-1">
                  <span className="text-black text-[10px] uppercase tracking-widest font-bold font-serif">Shipping</span>
                  <span className="text-gray-500 text-[10px] uppercase tracking-widest">Free Express Delivery</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* ADDITIONAL SECTIONS */}
      <div className="mt-10">
        <div className="py-16 bg-white border-y border-[#E0D8CC]/20">
          <TrustBrand />
        </div>
        <div className="py-16 bg-[#FAF9F6]">
          <WhyShop />
        </div>
        <Footer />
      </div>

    </div>
  );
};