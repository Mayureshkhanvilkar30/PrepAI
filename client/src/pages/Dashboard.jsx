import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!file || !jobDescription) {
      setError("Please upload a resume and enter a job description.");
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    // 🟢 File pathavnyasathi FormData lagto (JSON nahi chalat)
    const formData = new FormData();
    formData.append('resume', file);
    formData.append('jobDescription', jobDescription);

    try {
      const response = await axios.post('http://localhost:5000/api/ai/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong during analysis.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8 relative overflow-hidden font-sans">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600 rounded-full blur-[200px] opacity-20"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-600 rounded-full blur-[200px] opacity-20"></div>

      {/* Navbar */}
      <nav className="flex justify-between items-center mb-10 relative z-10">
        <h1 className="text-3xl font-extrabold tracking-tighter">Prep<span className="text-purple-500">AI</span> Dashboard</h1>
        <button onClick={handleLogout} className="px-5 py-2 border border-red-500/50 text-red-400 rounded-full hover:bg-red-500/10 transition">
          Logout
        </button>
      </nav>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        
        {/* Upload Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          className="p-8 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl"
        >
          <h2 className="text-2xl font-bold mb-6">Analyze Your Resume</h2>
          
          <form onSubmit={handleAnalyze} className="flex flex-col gap-6">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Upload Resume (PDF only)</label>
              <input 
                type="file" 
                accept=".pdf"
                onChange={(e) => setFile(e.target.files[0])}
                className="w-full p-3 bg-black/20 border border-white/10 rounded-xl text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-600 file:text-white hover:file:bg-purple-700 cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Paste Job Description</label>
              <textarea 
                rows="6" 
                placeholder="Paste the JD here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="w-full p-4 bg-black/20 border border-white/10 rounded-xl text-white outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              ></textarea>
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-xl font-bold text-white transition-all shadow-lg shadow-purple-500/30 disabled:opacity-50"
            >
              {loading ? "AI is Analyzing..." : "Scan Resume"}
            </button>
          </form>
        </motion.div>

        {/* Results Section */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
          className="p-8 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl flex flex-col"
        >
          <h2 className="text-2xl font-bold mb-6">AI Feedback</h2>
          
          {!result && !loading && (
             <div className="flex-1 flex items-center justify-center text-gray-500 text-center">
               Upload your resume and JD to see the AI analysis here.
             </div>
          )}

          {loading && (
            <div className="flex-1 flex items-center justify-center">
              <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
            </div>
          )}

          {result && (
            <div className="space-y-6 overflow-y-auto">
              <div className="p-6 bg-black/20 border border-white/10 rounded-2xl flex items-center justify-between">
                <span className="text-gray-300 font-semibold">Match Percentage</span>
                <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
                  {result.matchPercentage}%
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-green-400 mb-3">Top Strengths</h3>
                <div className="flex flex-wrap gap-2">
                  {result.strengths?.map((strength, i) => (
                    <span key={i} className="px-3 py-1 bg-green-500/10 border border-green-500/20 text-green-300 rounded-full text-sm">
                      {strength}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-red-400 mb-3">Missing Skills (To Improve)</h3>
                <div className="flex flex-wrap gap-2">
                  {result.missingSkills?.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-300 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>

      </div>
    </div>
  );
};

export default Dashboard;