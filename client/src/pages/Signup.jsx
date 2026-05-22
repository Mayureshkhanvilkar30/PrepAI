import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // 🟢 Backend la data pathvla
      await axios.post('http://localhost:5000/api/auth/signup', formData);
      
      // Success jhalay mhanun Login la pathvla
      alert("Account Created Successfully! Please Login.");
      navigate('/login'); 
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong, try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md p-8 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl"
      >
        <h2 className="text-3xl font-bold text-white mb-6">Create Account</h2>
        
        {error && <p className="text-red-400 text-sm mb-4 text-center">{error}</p>}
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input 
            name="name"
            type="text" 
            placeholder="Full Name" 
            onChange={handleChange}
            required
            className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:ring-2 ring-blue-500"
          />
          <input 
            name="email"
            type="email" 
            placeholder="Email" 
            onChange={handleChange}
            required
            className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:ring-2 ring-blue-500"
          />
          <input 
            name="password"
            type="password" 
            placeholder="Password" 
            onChange={handleChange}
            required
            className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:ring-2 ring-blue-500"
          />
          <button 
            disabled={loading}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold text-white transition disabled:opacity-50"
          >
            {loading ? "Creating..." : "Sign Up"}
          </button>
        </form>

        <p className="text-gray-400 text-sm mt-4 text-center">
          Already have an account? <span className="text-blue-400 cursor-pointer hover:underline" onClick={() => navigate('/login')}>Login</span>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;