// app/components/matches/MatchHeader.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface Team {
  id: string;
  name: string;
  code: string;
  logo?: string;
  score?: string;
  overs?: string;
}

interface MatchHeaderProps {
  match: {
    id: string;
    title: string;
    status: 'Live' | 'Upcoming' | 'Completed' | 'Abandoned';
    teams: Team[];
    venue: string;
    startTime: string;
    series: string;
    format: string;
    toss?: string;
    result?: {
      winner: string;
      margin: string;
      description: string;
    };
    manOfTheMatch?: string;
  };
}

export default function MatchHeader({ match }: MatchHeaderProps) {
  const [isFollowing, setIsFollowing] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live': return 'text-red-400';
      case 'Completed': return 'text-green-400';
      case 'Abandoned': return 'text-gray-400';
      default: return 'text-blue-400';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'Live': return 'bg-red-900/30 border-red-700';
      case 'Completed': return 'bg-green-900/30 border-green-700';
      case 'Abandoned': return 'bg-gray-900/30 border-gray-700';
      default: return 'bg-blue-900/30 border-blue-700';
    }
  };

  return (
    <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-6 md:p-8 mb-8 border border-gray-700">
      {/* Series and Format */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="text-gray-400">{match.series}</span>
          <span className="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded-full">
            {match.format}
          </span>
        </div>
        
        {/* Status Badge */}
        <div className={`px-4 py-2 rounded-lg border ${getStatusBg(match.status)}`}>
          <span className={`font-semibold ${getStatusColor(match.status)}`}>
            {match.status.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Match Title */}
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">
        {match.title}
      </h1>

      {/* Teams and Scores */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
        {match.teams.map((team, index) => (
          <div key={team.id} className="flex flex-col items-center">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-gray-700 flex items-center justify-center">
                {team.logo ? (
                  <img src={team.logo} alt={team.name} className="w-10 h-10" />
                ) : (
                  <span className="text-white text-2xl font-bold">{team.code}</span>
                )}
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-white">{team.name}</h3>
                {team.score && (
                  <div className="text-3xl font-bold text-white mt-2">
                    {team.score}
                    {team.overs && <span className="text-gray-400 text-xl ml-2">({team.overs})</span>}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Match Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="text-center">
          <div className="text-gray-400 text-sm mb-2">Venue</div>
          <div className="text-white font-medium flex items-center justify-center gap-2">
            <span>📍</span>
            {match.venue}
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-gray-400 text-sm mb-2">Date & Time</div>
          <div className="text-white font-medium">
            {new Date(match.startTime).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
            <br />
            <span className="text-gray-300">
              {new Date(match.startTime).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-gray-400 text-sm mb-2">Toss</div>
          <div className="text-white font-medium">
            {match.toss || 'Toss not taken yet'}
          </div>
        </div>
      </div>

      {/* Result (if completed) */}
      {match.result && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-green-900/20 to-green-800/10 rounded-xl p-6 mb-6 border border-green-700/30"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h4 className="text-xl font-bold text-green-400 mb-2">
                {match.result.winner} won by {match.result.margin}
              </h4>
              <p className="text-gray-300">{match.result.description}</p>
            </div>
            {match.manOfTheMatch && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-yellow-900/30 flex items-center justify-center">
                  <span className="text-yellow-400 text-xl">⭐</span>
                </div>
                <div>
                  <div className="text-gray-400 text-sm">Man of the Match</div>
                  <div className="text-yellow-400 font-semibold">{match.manOfTheMatch}</div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4">
        <button
          onClick={() => setIsFollowing(!isFollowing)}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            isFollowing
              ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
          }`}
        >
          {isFollowing ? '✓ Following' : '+ Follow Match'}
        </button>
        
        <button className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 transition-all">
          🎥 Watch Live
        </button>
        
        <button className="px-6 py-3 bg-gray-800 text-gray-400 rounded-lg hover:bg-gray-700 hover:text-white transition-colors">
          📱 Get Notifications
        </button>
        
        <button className="px-6 py-3 bg-gray-800 text-gray-400 rounded-lg hover:bg-gray-700 hover:text-white transition-colors">
          📤 Share
        </button>
      </div>
    </div>
  );
}