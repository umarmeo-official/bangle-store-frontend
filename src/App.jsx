import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute'; 

import { CartProvider } from './context/CartContext'; 
import { Toaster } from 'react-hot-toast'; 

// Import Pages
import { Home } from './Display/home';
import { Register } from './components/Register';
import { Login } from './components/Login';
import { Dashboard } from './Admin_Dashboard/Dashboard';
import { Cart } from './components/AddCard';
import { ProductDetails } from './Display/ProductDetail';

export function App() {
  return ( 
    <CartProvider>
      <Toaster 
        position="top-center" 
        reverseOrder={false} 
        containerStyle={{ top: 40 }}
      />
      
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </Router>
    </CartProvider>
  );
}