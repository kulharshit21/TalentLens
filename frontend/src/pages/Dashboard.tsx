import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setDashboardData, setLoading, setError } from '../features/analytics/analyticsSlice';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';
import { Briefcase, Users, TrendingUp, Activity } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, delay }: { title: string, value: string | number, icon: any, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    className="glass-panel p-6 relative overflow-hidden group"
  >
    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110">
      <Icon size={64} />
    </div>
    <div className="relative z-10">
      <p className="text-gray-400 font-medium mb-1">{title}</p>
      <h3 className="text-4xl font-bold text-white tracking-tight">{value}</h3>
    </div>
  </motion.div>
);

const Dashboard = () => {
  const dispatch = useAppDispatch();
  const { totalJobs, topSkills, loading, error } = useAppSelector(state => state.analytics);

  useEffect(() => {
    // Mocking initial load
    dispatch(setLoading(true));
    setTimeout(() => {
      dispatch(setDashboardData({
        totalJobs: 12543,
        topSkills: [
          { skill: 'Python', count: 8500 },
          { skill: 'SQL', count: 7200 },
          { skill: 'AWS', count: 6100 },
          { skill: 'React', count: 5400 },
          { skill: 'Machine Learning', count: 4800 },
        ],
        salaryData: [
          { role: 'Data Scientist', salary: 135000 },
          { role: 'Full Stack Engineer', salary: 120000 },
          { role: 'ML Engineer', salary: 145000 },
        ]
      }));
      dispatch(setLoading(false));
    }, 1000);
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Activity className="animate-pulse text-primary" size={48} />
      </div>
    );
  }

  if (error) return <div className="text-red-500 glass-panel p-6">Error: {error}</div>;

  return (
    <div className="space-y-8">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Platform Overview</h1>
          <p className="text-gray-400">Real-time insights into the talent marketplace</p>
        </div>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Jobs Indexed" value={totalJobs.toLocaleString()} icon={Briefcase} delay={0.1} />
        <StatCard title="Candidates Matched" value="48,211" icon={Users} delay={0.2} />
        <StatCard title="Avg. Match Score" value="84%" icon={TrendingUp} delay={0.3} />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-panel p-6"
      >
        <h2 className="text-2xl font-bold text-white mb-6">Trending Skills Demand</h2>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topSkills} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <defs>
                <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ec4899" stopOpacity={0.8}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
              <XAxis dataKey="skill" stroke="#9ca3af" tick={{ fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis stroke="#9ca3af" tick={{ fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip 
                cursor={{ fill: '#ffffff05' }}
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #ffffff10', borderRadius: '12px', color: '#fff' }}
                itemStyle={{ color: '#8b5cf6' }}
              />
              <Bar dataKey="count" fill="url(#colorCount)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
