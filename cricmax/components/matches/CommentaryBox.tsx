// app/components/matches/CommentaryBox.tsx
'use client';

import { useState, useEffect } from 'react';
import CommentaryItem from '../commentary/CommentaryItem';

interface Commentary {
  id: string;
  over: number;
  ball: number;
  text: string;
  event: 'NORMAL' | 'WICKET' | 'FOUR' | 'SIX' | 'MILESTONE';
  runs: number;
  batsman: string;
  bowler: string;
  timestamp: string;
}

interface CommentaryBoxProps {
  matchId: string;
}

export default function CommentaryBox({ matchId }: CommentaryBoxProps) {
  const [commentary, setCommentary] = useState<Commentary[]>([]);
  const [loading, setLoading] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchCommentary();
    
    if (autoRefresh) {
      const interval = setInterval(fetchCommentary, 10000);
      return () => clearInterval(interval);
    }
  }, [matchId, autoRefresh]);

  const fetchCommentary = async () => {
    try {
      const response = await fetch(`/api/matches/${matchId}/commentary`);
      const data = await response.json();
      setCommentary(data.slice(0, 20)); // Show last 20 comments
    } catch (error) {
      console.error('Error fetching commentary:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCommentary = commentary.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'wickets') return item.event === 'WICKET';
    if (filter === 'boundaries') return item.event === 'FOUR' || item.event === 'SIX';
    if (filter === 'milestones') return item.event === 'MILESTONE';
    return true;
  });

  const stats = {
    wickets: commentary.filter(c => c.event === 'WICKET').length,
    fours: commentary.filter(c => c.event === 'FOUR').length,
    sixes: commentary.filter(c => c.event === 'SIX').length,
    runs: commentary.reduce((sum, c) => sum + c.runs, 0),
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-8">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          <p className="mt-4 text-gray-400">Loading commentary...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-white">Ball-by-Ball Commentary</h3>
            <p className="text-gray-400 text-sm">Live updates from the match</p>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Auto Refresh Toggle */}
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                autoRefresh
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-800 text-gray-400'
              }`}
            >
              Auto: {autoRefresh ? 'ON' : 'OFF'}
            </button>
            
            {/* Refresh Button */}
            <button
              onClick={fetchCommentary}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              ↻ Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="px-6 py-4 border-b border-gray-800 bg-gray-900/50">
        <div className="flex flex-wrap gap-3">
          {['all', 'wickets', 'boundaries', 'milestones'].map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-4 py-2 rounded-lg capitalize text-sm font-medium transition-colors ${
                filter === filterType
                  ? filterType === 'wickets' ? 'bg-red-600 text-white' :
                    filterType === 'boundaries' ? 'bg-green-600 text-white' :
                    filterType === 'milestones' ? 'bg-yellow-600 text-white' :
                    'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {filterType}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 py-4 border-b border-gray-800 bg-gray-900/30">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">{stats.runs}</div>
            <div className="text-gray-400 text-sm">Runs</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-400">{stats.wickets}</div>
            <div className="text-gray-400 text-sm">Wickets</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">{stats.fours}</div>
            <div className="text-gray-400 text-sm">Fours</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">{stats.sixes}</div>
            <div className="text-gray-400 text-sm">Sixes</div>
          </div>
        </div>
      </div>

      {/* Commentary List */}
      <div className="p-6">
        {filteredCommentary.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400">No commentary available for the selected filter</p>
          </div>
        ) : (
          <div className="space-y-6 max-h-[500px] overflow-y-auto pr-4 custom-scrollbar">
            {filteredCommentary.map((item, index) => (
              <CommentaryItem key={item.id || index} commentary={item} index={index} />
            ))}
          </div>
        )}
      </div>

      {/* View Full Link */}
      <div className="p-6 border-t border-gray-800 bg-gray-900/50">
        <a
          href={`/matches/${matchId}/commentary`}
          className="block text-center py-3 bg-gray-800 text-gray-400 rounded-lg hover:bg-gray-700 hover:text-white transition-colors"
        >
          View Full Commentary →
        </a>
      </div>
    </div>
  );
}