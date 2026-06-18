import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';

const mockTrendData = [
  { month: 'Jan', ai: 4000, cloud: 2400, data: 2400 },
  { month: 'Feb', ai: 3000, cloud: 1398, data: 2210 },
  { month: 'Mar', ai: 2000, cloud: 9800, data: 2290 },
  { month: 'Apr', ai: 2780, cloud: 3908, data: 2000 },
  { month: 'May', ai: 1890, cloud: 4800, data: 2181 },
  { month: 'Jun', ai: 2390, cloud: 3800, data: 2500 },
  { month: 'Jul', ai: 3490, cloud: 4300, data: 2100 },
];

const Analytics = () => {
  return (
    <div className="space-y-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold text-white mb-2">Market Analytics</h1>
        <p className="text-gray-400">Deep dive into historical skill trends and predictive forecasting.</p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="glass-panel p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-8">Skill Demand Trajectory (2024)</h2>
        <div className="h-[500px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockTrendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorAI" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorCloud" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
              <XAxis dataKey="month" stroke="#9ca3af" axisLine={false} tickLine={false} />
              <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #ffffff10', borderRadius: '12px', color: '#fff' }}
              />
              <Area type="monotone" dataKey="ai" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorAI)" name="AI & ML" />
              <Area type="monotone" dataKey="cloud" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorCloud)" name="Cloud Architecture" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};

export default Analytics;
