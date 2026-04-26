import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // Hook import kiya

export const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity } = useCart(); // Context se functions nikale

  const totalAmount = cartItems.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0);

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-24 px-6 md:px-12 pt-25">
      <div className="container mx-auto max-w-6xl">

        <div className="mb-8 md:mb-12">
          <button 
            onClick={() => navigate(-1)} 
            className="group flex items-center gap-3 text-[11px] uppercase bg-[#e9dcc9] p-2 tracking-[3px] text-black/60 hover:text-black transition-all duration-300"
          >
            <div className="w-8 h-[1px] bg-black/20 group-hover:w-12 group-hover:bg-[#b8926a] transition-all duration-500"></div>
            Return to Collection
          </button>
        </div>
        
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif uppercase tracking-[6px] text-black">
            Your <span className="text-[#b8926a]">Cart</span>
          </h2>
          <div className="h-[1px] w-50  bg-[#b8926a] mx-auto mt-4"></div>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-24 bg-white border border-[#E0D8CC] shadow-sm">
            <p className="text-gray-400 font-serif italic text-xl mb-8 text-center px-4">
               Aapka shopping bag bilkul khali hai.
            </p>
            <button 
              onClick={() => navigate('/')}
              className="bg-black text-white px-10 py-4 text-[10px] uppercase tracking-[3px] font-bold hover:bg-[#b8926a] transition-all duration-500"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* List of Items */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item) => (
                <div key={item._id} className="flex flex-col sm:flex-row items-center gap-8 bg-white p-6 border border-[#E0D8CC] shadow-sm">
                  <div className="w-32 h-32 bg-[#f9f9f9] flex-shrink-0">
                    <img 
                      src={`https://bangle-store-server.vercel.app/uploads/${item.image}`} 
                      className="w-full h-full object-contain"
                      alt={item.name}
                    />
                  </div>
                  
                  <div className="flex-grow text-center sm:text-left">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-black mb-2">{item.name}</h3>
                    <p className="text-[#b8926a] text-[10px] uppercase font-bold mb-4">{item.category?.name || "Premium"}</p>
                    <div className="flex items-center justify-center sm:justify-start gap-4">
                       <p className="font-bold text-lg">PKR {Number(item.price).toLocaleString()}</p>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex flex-col items-center sm:items-end gap-6">
                    <button 
                      onClick={() => removeFromCart(item._id)}
                      className="text-gray-400 hover:text-red-500 text-[10px] uppercase tracking-widest underline"
                    >
                      Remove
                    </button>
                    
                    <div className="flex items-center border border-gray-100 shadow-inner">
                      <button 
                        onClick={() => updateQuantity(item._id, -1)}
                        className="px-4 py-2 hover:bg-gray-50 text-xl"
                      >−</button>
                      <span className="px-6 py-2 text-sm font-bold bg-gray-50/50">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item._id, 1)}
                        className="px-4 py-2 hover:bg-gray-50 text-xl"
                      >+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-white p-10 border border-[#E0D8CC] h-fit sticky top-36">
              <h3 className="text-xl font-serif mb-8 uppercase tracking-[3px] border-b pb-4">Checkout</h3>
              <div className="space-y-4 mb-10">
                <div className="flex justify-between text-sm text-gray-500 italic">
                  <span>Subtotal</span>
                  <span className="text-black font-bold">PKR {totalAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500 italic border-b pb-4">
                  <span>Shipping</span>
                  <span className="text-green-600 font-bold">Free</span>
                </div>
                <div className="flex justify-between text-xl font-bold pt-4">
                  <span>Total</span>
                  <span className="text-[#b8926a]">PKR {totalAmount.toLocaleString()}</span>
                </div>
              </div>

              <button className="w-full bg-black text-white py-5 text-[10px] uppercase tracking-[4px] font-bold hover:bg-[#b8926a] transition-all duration-700">
                Confirm
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};