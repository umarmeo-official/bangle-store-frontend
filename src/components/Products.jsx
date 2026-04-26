import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import axios from 'axios';
import { useCart } from '../context/CartContext'; // 1. Context mangwaya
import { Navigate, useNavigate } from 'react-router-dom';

export const Products = ({ activeFilter, searchQuery }) => {
  const { addToCart } = useCart(); // 2. Add to Cart function nikala
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [sortOption, setSortOption] = useState("Sort By");
  const [loading, setLoading] = useState(true);
  const productsRef = useRef([]);
  const navigate = useNavigate();

  // Fetch data
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get('https://bangle-store-server.vercel.app/api/products/all');
        setAllProducts(res.data);
        setFilteredProducts(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Fetch Error:", err);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Combined Filter Logic
  useEffect(() => {
    if (allProducts.length > 0) {
      handleCombinedFilter();
    }
  }, [activeFilter, searchQuery, allProducts]);

  const handleCombinedFilter = () => {
    gsap.to(productsRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.3,
      onComplete: () => {
        let result = allProducts;
        if (activeFilter !== "All") {
          result = result.filter(p => 
            p.category?.name.toLowerCase().includes(activeFilter.toLowerCase())
          );
        }
        if (searchQuery) {
          result = result.filter(p => 
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (p.category?.name && p.category.name.toLowerCase().includes(searchQuery.toLowerCase()))
          );
        }
        setFilteredProducts(result);
      }
    });
  };

  const handleSort = (option) => {
    setSortOption(option);
    let sortedProducts = [...filteredProducts];
    if (option === "Price: Low to High") sortedProducts.sort((a, b) => a.price - b.price);
    else if (option === "Price: High to Low") sortedProducts.sort((a, b) => b.price - a.price);
    else if (option === "Rating") sortedProducts.sort((a, b) => (b.rating || 5) - (a.rating || 5));
    setFilteredProducts(sortedProducts);
  };

  useGSAP(() => {
    if (filteredProducts.length > 0) {
      const targets = productsRef.current.filter(Boolean);
      gsap.fromTo(targets,
        { opacity: 0, y: 40, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" }
      );
    }
  }, [filteredProducts]);

  if (loading) return (
    <div className="bg-[#dedcd7] min-h-screen flex items-center justify-center">
      <div className="text-[#b8926a] font-serif text-2xl animate-pulse uppercase tracking-[5px]">
        Loading Collection...
      </div>
    </div>
  );

  return (
    <div className="bg-[#dedcd7] text-black py-20 px-6 md:px-12 min-h-screen">
      <div className="container mx-auto">
        <div className="relative mb-16">
          <div className="text-center w-full">
            <h2 className="text-4xl md:text-5xl font-serif tracking-tight text-black">
              Our <span className="text-[#b8926a]">Products</span>
            </h2>
            <div className="h-[1px] w-50 bg-[#b8926a] mx-auto mt-4"></div>
            {searchQuery && (
              <p className="mt-4 text-sm text-gray-500 italic">
                Showing results for: "<span className="text-[#b8926a]">{searchQuery}</span>"
              </p>
            )}
          </div>
          
          <div className="absolute sm:right-0 right-15 sm:top-0 top-17 z-40">
            <div className="relative group">
              <button className="border border-[#E0D8CC] bg-[#e9dcc9] px-6 py-2 text-sm flex items-center gap-2 hover:border-[#b8926a] transition-all">
                {sortOption} <span className="text-xs">▼</span>
              </button>
              <div className="absolute right-0 top-full hidden group-hover:block bg-white border border-[#E0D8CC] shadow-xl w-48 mt-1 z-50">
                {["Price: Low to High", "Price: High to Low", "Rating"].map(option => (
                  <button key={option} onClick={() => handleSort(option)} className="block w-full text-left px-4 py-3 text-sm hover:bg-[#FAF9F6] hover:text-[#b8926a]">
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product, index) => (
            <div key={product._id} ref={(el) => (productsRef.current[index] = el)} className="group relative bg-white p-4 rounded-sm border border-[#E0D8CC] hover:shadow-lg transition-all duration-300">
              <div className="w-full h-64 mb-4 overflow-hidden flex items-center justify-center bg-gray-50 relative">
                <img src={`https://bangle-store-server.vercel.app/uploads/${product.image}`} alt={product.name} className="max-h-full object-contain transform group-hover:scale-105 transition-transform duration-500" />
                
                {/* 3. BUTTONS AREA */}
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button 
                    onClick={() => navigate(`/product/${product._id}`)}
                    className="bg-white text-black px-4 py-2 text-xs uppercase tracking-wider font-semibold hover:bg-[#b8926a] hover:text-white transition-colors"
                    >
                      View
                    </button>
                    {/* Add to Cart Button Logic */}
                    <button 
                      onClick={() => addToCart(product)} 
                      className="bg-white text-black px-4 py-2 text-xs uppercase tracking-wider font-semibold hover:bg-[#b8926a] hover:text-white transition-colors"
                    >
                      Add to Cart
                    </button>
                </div>
              </div>
              
              <h3 className="text-sm font-medium text-black mb-1 truncate uppercase tracking-widest">{product.name}</h3>
              <p className="text-[10px] text-[#b8926a] font-bold mb-2 uppercase italic tracking-wider">{product.category?.name || "Bangles"}</p>
              <div className="flex items-center gap-1 mb-2 text-xs">
                {[...Array(5)].map((_, i) => <span key={i} className={i < (product.rating || 5) ? "text-yellow-400" : "text-gray-300"}>★</span>)}
              </div>
              <p className="text-lg font-bold text-black">PKR {Number(product.price).toLocaleString('en-PK')}</p>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 font-serif italic text-xl">
              {searchQuery ? `"${searchQuery}" ke liye koi product nahi mili.` : "Is category mein koi products nahi hain."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};