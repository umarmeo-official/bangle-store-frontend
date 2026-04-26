import React, { useState } from 'react';

export function Settings() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-[#b8926a] text-2xl font-light uppercase tracking-[0.2em] mb-6">
        Store <span className="font-bold">Settings</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Profile Settings */}
        <div className="bg-[#1e293b] p-8 rounded-2xl border border-gray-700 shadow-xl">
          <h3 className="text-white font-bold mb-6 border-b border-gray-700 pb-2">Admin Profile</h3>
          <div className="space-y-4">
            <div>
              <label className="text-gray-400 text-xs uppercase block mb-2">Display Name</label>
              <input type="text" defaultValue="Umar Developer" className="w-full bg-[#0f172a] border border-gray-700 p-3 rounded text-white focus:border-[#b8926a] outline-none" />
            </div>
            <div>
              <label className="text-gray-400 text-xs uppercase block mb-2">Email Address</label>
              <input type="email" defaultValue="admin@bangles.com" className="w-full bg-[#0f172a] border border-gray-700 p-3 rounded text-white focus:border-[#b8926a] outline-none" />
            </div>
            <button className="bg-[#b8926a] text-white px-6 py-2 rounded font-bold text-xs uppercase hover:bg-[#9e6f29]">Update Profile</button>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-[#1e293b] p-8 rounded-2xl border border-gray-700 shadow-xl">
          <h3 className="text-white font-bold mb-6 border-b border-gray-700 pb-2">Security</h3>
          <div className="space-y-4">
            <div>
              <label className="text-gray-400 text-xs uppercase block mb-2">Current Password</label>
              <input type="password" placeholder="********" className="w-full bg-[#0f172a] border border-gray-700 p-3 rounded text-white focus:border-[#b8926a] outline-none" />
            </div>
            <div>
              <label className="text-gray-400 text-xs uppercase block mb-2">New Password</label>
              <input type="password" placeholder="New Password" className="w-full bg-[#0f172a] border border-gray-700 p-3 rounded text-white focus:border-[#b8926a] outline-none" />
            </div>
            <button className="border border-[#b8926a] text-[#b8926a] px-6 py-2 rounded font-bold text-xs uppercase hover:bg-[#b8926a] hover:text-white transition-all">Change Password</button>
          </div>
        </div>
      </div>
    </div>
  );
}