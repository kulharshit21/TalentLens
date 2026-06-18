import React, { useState } from 'react';
import { Dashboard } from './pages/Dashboard';
import { Match } from './pages/Match';
import { Analytics } from './pages/Analytics';

function App() {
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'match' | 'analytics'>('dashboard');

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <nav className="bg-gray-800 p-4 border-b border-gray-700 shadow-md flex gap-6 px-8 items-center">
        <div className="font-bold text-2xl tracking-wide mr-8 text-blue-400">TalentLens</div>
        <button
          onClick={() => setCurrentPage('dashboard')}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            currentPage === 'dashboard' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700'
          }`}
        >
          Dashboard
        </button>
        <button
          onClick={() => setCurrentPage('match')}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            currentPage === 'match' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700'
          }`}
        >
          Matcher
        </button>
        <button
          onClick={() => setCurrentPage('analytics')}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            currentPage === 'analytics' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700'
          }`}
        >
          Analytics
        </button>
      </nav>

      <main>
        {currentPage === 'dashboard' && <Dashboard />}
        {currentPage === 'match' && <Match />}
        {currentPage === 'analytics' && <Analytics />}
      </main>
    </div>
  );
}

export default App;
