import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchMatches } from '../features/match/matchSlice';

export const Match: React.FC = () => {
  const [inputSkills, setInputSkills] = useState('');
  const dispatch = useAppDispatch();
  const { matches, status } = useAppSelector((state) => state.match);

  const handleMatch = () => {
    const skills = inputSkills.split(',').map(s => s.trim()).filter(s => s);
    if (skills.length > 0) {
      dispatch(fetchMatches(skills));
    }
  };

  return (
    <div className="p-8 bg-gray-900 min-h-screen text-white flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
        AI Job Matcher
      </h1>
      <p className="text-gray-400 mb-8 max-w-xl text-center">
        Enter your skills separated by commas to get AI-powered job recommendations under 100ms.
      </p>

      <div className="w-full max-w-2xl bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 mb-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            className="flex-1 bg-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. Python, React, Machine Learning"
            value={inputSkills}
            onChange={(e) => setInputSkills(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleMatch()}
          />
          <button
            onClick={handleMatch}
            disabled={status === 'loading'}
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50"
          >
            {status === 'loading' ? 'Matching...' : 'Find Matches'}
          </button>
        </div>
      </div>

      <div className="w-full max-w-2xl space-y-4">
        {matches.map((match, idx) => (
          <div key={idx} className="bg-gray-800 p-5 rounded-xl border border-gray-700 flex justify-between items-center hover:border-gray-500 transition-colors">
            <div>
              <h3 className="text-xl font-semibold text-gray-100">{match.job_title}</h3>
              <p className="text-gray-400">{match.company}</p>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-sm text-gray-400 mb-1">Match Score</span>
              <span className={`text-xl font-bold ${(match.score * 100) > 80 ? 'text-green-400' : 'text-blue-400'}`}>
                {(match.score * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        ))}
        {status === 'idle' && matches.length === 0 && inputSkills && (
          <div className="text-gray-500 text-center mt-8">No matches found. Try entering more skills!</div>
        )}
      </div>
    </div>
  );
};
