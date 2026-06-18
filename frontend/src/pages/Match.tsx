import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setCandidateSkills, setMatches, setLoading, setError } from '../features/match/matchSlice';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, AlertCircle, Loader2, ArrowRight } from 'lucide-react';

const Match = () => {
  const [input, setInput] = useState('');
  const [focused, setFocused] = useState(false);
  const dispatch = useAppDispatch();
  const { matches, loading, error } = useAppSelector(state => state.match);

  const handleMatch = async () => {
    if (!input.trim()) return;
    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      const skillsList = input.split(',').map(s => s.trim()).filter(s => s);
      dispatch(setCandidateSkills(skillsList));
      const response = await axios.post('http://localhost:8000/match', {
        candidate_skills: skillsList
      });
      dispatch(setMatches(response.data.matches));
    } catch (err: any) {
      dispatch(setError(err.message || 'Failed to fetch matches'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 mb-4"
        >
          <Sparkles size={16} />
          <span className="text-sm font-semibold tracking-wide">AI-POWERED MATCHING</span>
        </motion.div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500">
          Find Your Perfect Role
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Enter your skills below and let our NLP engine analyze thousands of job descriptions in milliseconds.
        </p>
      </div>

      <motion.div 
        layout
        className={`relative max-w-3xl mx-auto rounded-2xl transition-all duration-500 ${focused ? 'shadow-[0_0_40px_rgba(139,92,246,0.3)] scale-[1.02]' : ''}`}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-20 blur-xl rounded-full" />
        <div className="relative glass-panel flex items-center p-2">
          <div className="pl-4 pr-2 text-gray-400">
            <Search size={24} className={focused ? 'text-primary' : ''} />
          </div>
          <input
            type="text"
            className="flex-1 bg-transparent border-none outline-none text-xl text-white placeholder-gray-500 px-2 py-4"
            placeholder="e.g. Python, React, Machine Learning, AWS..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyDown={(e) => e.key === 'Enter' && handleMatch()}
          />
          <button
            onClick={handleMatch}
            disabled={loading || !input.trim()}
            className="premium-btn ml-2 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <ArrowRight size={20} />}
            <span>Analyze</span>
          </button>
        </div>
      </motion.div>

      {error && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-3"
        >
          <AlertCircle size={20} />
          <p>{error}</p>
        </motion.div>
      )}

      <AnimatePresence>
        {matches.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8"
          >
            {matches.map((match, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                key={match.job_id}
                className="glass-panel p-6 group hover:border-primary/30 transition-colors"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent transition-all">
                      {match.title}
                    </h3>
                    <p className="text-gray-400 text-sm">Req ID: {match.job_id}</p>
                  </div>
                  
                  {/* Score Ring */}
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                      <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" className="text-white/10" />
                      <motion.circle 
                        initial={{ strokeDasharray: "0 1000" }}
                        animate={{ strokeDasharray: `${match.score * 175.9} 1000` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" 
                        strokeLinecap="round"
                        className={match.score > 0.6 ? "text-green-400" : match.score > 0.3 ? "text-yellow-400" : "text-gray-400"}
                      />
                    </svg>
                    <span className="font-bold text-sm">{(match.score * 100).toFixed(0)}%</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <p className="text-sm text-gray-500 font-medium">Matched Keywords</p>
                  <div className="flex flex-wrap gap-2">
                    {match.matched_keywords.map((kw: string, i: number) => (
                      <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Match;
