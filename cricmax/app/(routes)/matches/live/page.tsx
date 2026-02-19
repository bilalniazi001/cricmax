// app/(routes)/matches/live/page.tsx
'use client';

import { useState, useEffect } from 'react';
import LiveScoreCard from '@/components/matches/LiveScoreCard';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { Match } from '../../../../../types/cricket';

export default function LiveMatchesPage() {
  const [liveMatches, setLiveMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFormat, setSelectedFormat] = useState('all');
  const [autoRefresh, setAutoRefresh] = useState(true);

  useEffect(() => {
    fetchLiveMatches();
    
    // Auto-refresh every 30 seconds
    let interval: NodeJS.Timeout;
    if (autoRefresh) {
      interval = setInterval(fetchLiveMatches, 30000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [autoRefresh]);

  const fetchLiveMatches = async () => {
    try {
      const response = await fetch('/api/cricbuzz/live');
      const data = await response.json();
      const list = Array.isArray(data) ? data : data?.matches ?? data?.live ?? [];
      setLiveMatches(list);
    } catch (error) {
      console.error('Error fetching live matches:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredMatches = liveMatches.filter(match => {
    if (selectedFormat === 'all') return true;
    return match.format === selectedFormat;
  });

  const formats = [
    { id: 'all', label: 'All Formats' },
    { id: 'test', label: 'Test' },
    { id: 'odi', label: 'ODI' },
    { id: 't20', label: 'T20' },
  ];

  if (loading) {
    return <LoadingSpinner message="Loading live matches..." />;
  }

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-white">Live Cricket</h1>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-red-400 font-medium">LIVE</span>
            </div>
          </div>
          
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              autoRefresh
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
            }`}
          >
            {autoRefresh ? 'Auto Refresh: ON' : 'Auto Refresh: OFF'}
          </button>
        </div>
        
        <p className="text-gray-400">
          Real-time cricket scores and updates from around the world
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-8">
        {formats.map((format) => (
          <button
            key={format.id}
            onClick={() => setSelectedFormat(format.id)}
            className={`px-5 py-2 rounded-xl font-medium transition-all duration-300 ${
              selectedFormat === format.id
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-900/30'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
            }`}
          >
            {format.label}
          </button>
        ))}
        
        <select className="bg-gray-800 text-white px-4 py-2 rounded-xl border border-gray-700">
          <option>All Tournaments</option>
          <option>The Ashes</option>
          <option>World Cup</option>
          <option>IPL</option>
          <option>Big Bash</option>
        </select>
      </div>

      {/* Live Matches Grid */}
      {filteredMatches.length === 0 ? (
        <div className="text-center py-16 bg-gray-900/50 rounded-2xl border border-gray-800">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-800 flex items-center justify-center">
            <span className="text-3xl">📡</span>
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">No Live Matches</h3>
          <p className="text-gray-400 mb-6">There are no live matches at the moment</p>
          <a
            href="/matches/upcoming"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Check Upcoming Matches
            <span>→</span>
          </a>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredMatches.map((match) => (
              <LiveScoreCard key={match.id} match={match} />
            ))}
          </div>
          
          {/* Live Commentary Ticker */}
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-6 mb-8 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Live Commentary</h3>
              <span className="text-gray-400 text-sm">Updated just now</span>
            </div>
            
            <div className="space-y-4">
              {filteredMatches.map((match) => (
                <div key={match.id} className="border-l-4 border-blue-500 pl-4 py-2">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-medium">{match.title}</span>
                    <span className="text-gray-400 text-sm">{match.venue}</span>
                  </div>
                  <p className="text-gray-300 text-sm mt-1">
                    {match.commentary?.[match.commentary.length - 1]?.text || 'Ball in progress...'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Live Stats */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700">
        <h3 className="text-xl font-bold text-white mb-6">Live Match Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredMatches.map((match) => (
            <div key={match.id} className="bg-gray-800/50 rounded-xl p-6">
              <h4 className="text-lg font-semibold text-white mb-4">{match.title}</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm text-gray-400 mb-1">
                    <span>Run Rate</span>
                    <span>{(match.currentScore?.runRate || 0).toFixed(2)}</span>
                  </div>
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${Math.min(((match.currentScore?.runRate || 0) / 10) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">{match.currentScore?.runs || 0}</div>
                    <div className="text-gray-400 text-sm">Runs</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">{match.currentScore?.wickets || 0}</div>
                    <div className="text-gray-400 text-sm">Wickets</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}