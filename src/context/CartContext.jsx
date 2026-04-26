import React, { createContext, useState, useContext, useEffect } from 'react';
import toast from 'react-hot-toast'; // 1. Toast import kiya

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('u_nexora_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('u_nexora_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const isExist = prev.find((item) => item._id === product._id);
      if (isExist) {
        return prev.map((item) =>
          item._id === product._id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });

    // 2. ALERT KHATAM - Professional Center Toast
    toast.success(`${product.name.toUpperCase()} ADDED TO BAG`, {
      duration: 2000,
      style: {
        borderRadius: '0px',
        background: '#f0eee6',
        color: '#b8926a',
        border: '1px solid #e9dcc9',
        padding: '16px',
        fontSize: '14px',
        letterSpacing: '2px',
        minWidth: '300px',
      },
      iconTheme: {
        primary: '#b8926a',
        secondary: '#fff',
      },
    });
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item._id !== id));
  };

  const updateQuantity = (id, amount) => {
    setCartItems(prev => prev.map(item => 
      item._id === id ? { ...item, quantity: Math.max(1, (item.quantity || 1) + amount) } : item
    ));
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);