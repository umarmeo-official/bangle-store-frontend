import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('name', formData.name);
    data.append('email', formData.email);
    data.append('password', formData.password);
    data.append('image', image);

    try {
      await axios.post('https://bangle-store-server.vercel.app/api/auth/register', data);
      alert('Registration Successful!');
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.message || 'Error occurred during registration');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f5ea] px-4 py-12">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-[#eeebda] p-10 shadow-2xl border border-[#b8926a]/30">
        <div className="text-center">
          <h2 className="text-4xl font-extralight tracking-widest text-[#b8926a] uppercase">
            Bangle Store
          </h2>
          <p className="mt-2 text-sm text-[#b8926a]/70">Rigester in to your acount</p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <input
              type="text"
              required
              className="block w-full rounded-md border-0 bg-transparent py-2.5 px-3 text-black ring-1 ring-[#b8926a] placeholder:text-gray-400 focus:ring-2 focus:ring-[#e9dcc9] outline-none"
              placeholder="Your Name"
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <input
              type="email"
              required
              className="block w-full rounded-md border-0 bg-transparent py-2.5 px-3 text-black ring-1 ring-[#b8926a] placeholder:text-gray-400 focus:ring-2 focus:ring-[#e9dcc9] outline-none"
              placeholder="Email address"
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <input
              type="password"
              required
              className="block w-full rounded-md border-0 bg-transparent py-2.5 px-3 text-black ring-1 ring-[#b8926a] placeholder:text-gray-400 focus:ring-2 focus:ring-[#e9dcc9] outline-none"
              placeholder="Password"
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <div className="flex flex-col space-y-1">
            <label className="text-sm text-[#9e6f29]/80">Profile Photo</label>
            <input
              type="file"
              className="text-sm text-[#b8926a] file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-[#b8926a]/20 file:text-[#c0a479] cursor-pointer"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-[#b8926a] py-3 font-semibold text-white hover:bg-[#9e6f29] transition-all active:scale-95"
          >
            Register Now
          </button>
        </form>

        {/* Niche wala option */}
        <p className="mt-6 text-center text-sm text-[#b8926a]/70">
          Already have an account?{' '}
          <button 
            onClick={() => navigate('/login')} 
            className="font-semibold text-[#b8926a] hover:text-[#e9dcc9] transition-colors"
          >
            Login here
          </button>
        </p>
      </div>
    </div>
  );
}