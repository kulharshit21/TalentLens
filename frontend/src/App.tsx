import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LayoutDashboard, Target, Activity, BrainCircuit } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Match from './pages/Match';
import Analytics from './pages/Analytics';

const NavLink = ({ to, icon: Icon, children }: { to: string, icon: any, children: React.ReactNode }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link to={to} className="relative group px-4 py-2 flex items-center gap-2">
      <div className={`transition-colors duration-300 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
        <Icon size={18} className={isActive ? 'animate-pulse' : ''} />
      </div>
      <span className={`font-medium transition-colors duration-300 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
        {children}
      </span>
      {isActive && (
        <motion.div
          layoutId="navbar-indicator"
          className="absolute inset-0 bg-white/10 rounded-xl -z-10 border border-white/10"
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        />
      )}
    </Link>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="h-full"
      >
        <Routes location={location}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/match" element={<Match />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        
        {/* Floating Navigation Bar */}
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
          <div className="glass-panel py-2 px-2 flex items-center gap-2 rounded-2xl">
            <div className="flex items-center gap-2 px-4 mr-2 border-r border-white/10">
              <BrainCircuit className="text-primary animate-pulse" size={24} />
              <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                TalentLens
              </span>
            </div>
            <NavLink to="/" icon={LayoutDashboard}>Dashboard</NavLink>
            <NavLink to="/match" icon={Target}>Matcher</NavLink>
            <NavLink to="/analytics" icon={Activity}>Analytics</NavLink>
          </div>
        </div>

        <AnimatedRoutes />
      </div>
    </Router>
  );
}

export default App;
