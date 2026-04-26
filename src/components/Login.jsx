import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('https://bangle-store-server.vercel.app/api/auth/login', { email, password });
      
      // Ye log add karke check karein ke console mein 'admin' aa raha hai ya nahi
      console.log("User Data from DB:", res.data.user); 

      localStorage.setItem('user', JSON.stringify(res.data.user)); 
      if (res.data.token) localStorage.setItem('token', res.data.token);

      alert('Login Success!');
      
      // Redirect Logic
      if (res.data.user.role === 'admin') {
          window.location.href='/admin';
      } else {
          window.location.href='/';
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Invalid Credentials');
    }
};

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f5ea] px-4 py-12">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-[#eeebda] p-10 shadow-2xl border border-[#b8926a]/30">
        <div className="text-center">
          <h2 className="text-4xl font-extralight tracking-widest text-[#b8926a] uppercase">
            Welcome Back
          </h2>
          <p className="mt-2 text-sm text-[#b8926a]/70">Log in to your account</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4">
            <input
              type="email"
              required
              className="block w-full rounded-md border-0 bg-transparent py-2.5 px-3 text-black ring-1 ring-[#b8926a] placeholder:text-gray-400 focus:ring-2 focus:ring-[#e9dcc9] outline-none"
              placeholder="Email address"
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              required
              className="block w-full rounded-md border-0 bg-transparent py-2.5 px-3 text-black ring-1 ring-[#b8926a] placeholder:text-gray-400 focus:ring-2 focus:ring-[#e9dcc9] outline-none"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center">
              <input type="checkbox" className="h-4 w-4 rounded border-[#b8926a] bg-transparent text-[#b8926a]" />
              <label className="ml-2 text-[#9e6f29]/80">Remember me</label>
            </div>
            <a href="#" className="text-[#b8926a] hover:text-[#e9dcc9]">Forgot password?</a>
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-[#b8926a] py-3 font-semibold text-white hover:bg-[#9e6f29] transition-all active:scale-95"
          >
            LOG IN
          </button>
        </form>

        {/* Niche wala option */}
        <p className="mt-6 text-center text-sm text-[#b8926a]/70">
          Not a member yet?{' '}
          <button 
            onClick={() => navigate('/register')} 
            className="font-semibold text-[#b8926a] hover:text-[#e9dcc9] transition-colors"
          >
            Register now
          </button>
        </p>
      </div>
    </div>
  );
}