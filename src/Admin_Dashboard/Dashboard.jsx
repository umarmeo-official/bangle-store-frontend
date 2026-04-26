import React, { useState } from 'react';
import { Sidebar } from "../components/SlideBar";
import { Header } from "../components/Dash_Header";
import { AddCategory } from "../components/AddCategory"; 
import { ShowCategory } from "../components/Categorys";
import { AddProduct } from "../components/AddProduct";
import { ShowProduct } from "../components/ShowProduct"; 
import { Orders } from "../components/Orders";
import { Settings } from "../components/Settings";
import { DashboardContent } from "../components/StatsCard";
import { EditProduct } from '../components/Edit_product';
import { DashboardFooter } from '../components/Dash_footer';

export function Dashboard() {
  const [view, setView] = useState('stats'); 
  const [editProductId, setEditProductId] = useState(null); 

  return (
    <>
      {/* Scrollbar chupanay ke liye CSS */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* h-screen aur overflow-hidden lagaya hai taaki page scroll na ho */}
      <div className="flex h-screen bg-[#0f172a] overflow-hidden font-sans">

        {/* Sidebar: Ye hamesha fix rahega */}
        <div className="flex-shrink-0">
          <Sidebar setView={setView} activeView={view} />
        </div>

        {/* Right Side: Header + Content + Footer */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

          {/* Header: Ye top par fix rahega */}
          <Header />

          {/* Main Scrollable Area: Sirf ye upar niche hoga */}
          <main className="flex-1 overflow-y-auto p-8 no-scrollbar bg-[#0f172a]">
            <div className="max-w-7xl mx-auto">
              {view === 'stats' && (
                <div className="animate-in fade-in duration-500">
                  <DashboardContent />
                </div>
              )}

              {view === 'add-cat' && <AddCategory />}
              {view === 'show-cat' && <ShowCategory setView={setView} />}
              {view === 'add-prod' && <AddProduct />}
              {view === 'show-prod' && (
                <ShowProduct setView={setView} setEditProductId={setEditProductId} />
              )}
              {view === 'edit-prod' && (
                <EditProduct key={editProductId} productId={editProductId} setView={setView} />
              )}
              {view === 'orders' && <Orders />}
              {view === 'settings' && <Settings />}
              {view === 'users' && <div className="text-white">Customers List coming soon...</div>}
            </div>
          </main>

          {/* Footer: Ye bottom par fix rahega */}
          <footer className="flex-shrink-0 bg-[#111827] border-t border-gray-800">
            <DashboardFooter />
          </footer>

        </div>
      </div>
    </>
  );
} 