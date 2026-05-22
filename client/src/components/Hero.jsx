import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, FileText, Mic, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();

  const features = [
    { title: "Resume Analysis", icon: <FileText className="text-purple-400"/>, desc: "AI scans your resume against JD." },
    { title: "Mock Interviews", icon: <Mic className="text-blue-400"/>, desc: "Real-time voice based interview practice." },
    { title: "Smart Feedback", icon: <BrainCircuit className="text-pink-400"/>, desc: "Actionable insights for improvement." }
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-hidden relative font-sans">
      {/* Decorative Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600 rounded-full blur-[200px] opacity-20"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600 rounded-full blur-[200px] opacity-20"></div>

      <nav className="flex justify-between items-center px-12 py-8 relative z-10">
        <h1 className="text-2xl font-bold tracking-tighter">Prep<span className="text-purple-500">AI</span></h1>
        <button onClick={() => navigate('/login')} className="px-6 py-2 border border-white/10 rounded-full hover:bg-white/5 transition">Login</button>
      </nav>

      <header className="flex flex-col items-center pt-20 px-6 relative z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="text-7xl font-extrabold text-center tracking-tight mb-6"
        >
          Ace Your Next <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Interview with AI</span>
        </motion.h1>
        
        <p className="text-gray-400 text-lg mb-10 max-w-lg text-center">
          PrepAI provides a personalized, AI-driven preparation environment tailored to your resume and the job you want.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => navigate('/login')}
          className="px-10 py-4 bg-white text-black rounded-full font-bold flex items-center gap-2 hover:bg-gray-200 transition"
        >
          Start Practicing <ArrowRight size={20} />
        </motion.button>
      </header>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-24 px-6 pb-20">
        {features.map((f, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl"
          >
            <div className="mb-4">{f.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-gray-400 text-sm">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Hero;