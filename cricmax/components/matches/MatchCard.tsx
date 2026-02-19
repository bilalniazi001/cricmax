// app/components/matches/MatchCard.tsx - COMPLETE FIXED VERSION
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface Team {
  id: string;
  name: string;
  code: string;
  score?: string;
  overs?: string;
  logo?: string;
}

interface MatchCardProps {
  match: {
    id: string;
    title: string;
    status: 'Live' | 'Upcoming' | 'Completed' | 'Abandoned';
    teams: Team[];
    venue: string;
    startTime: string;
    series: string;
    format?: string;  // Changed to string for flexibility
    result?: string;
    manOfTheMatch?: string;
    featured?: boolean;
  };
}

export default function MatchCard({ match }: MatchCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live':
        return { text: 'text-red-400', bg: 'bg-red-900/20', border: 'border-red-700' };
      case 'Completed':
        return { text: 'text-green-400', bg: 'bg-green-900/20', border: 'border-green-700' };
      case 'Abandoned':
        return { text: 'text-gray-400', bg: 'bg-gray-900/20', border: 'border-gray-700' };
      default:
        return { text: 'text-blue-400', bg: 'bg-blue-900/20', border: 'border-blue-700' };
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'Live':
        return 'LIVE';
      case 'Completed':
        return 'COMPLETED';
      case 'Abandoned':
        return 'ABANDONED';
      default:
        return 'UPCOMING';
    }
  };

  const statusColors = getStatusColor(match.status);
  const isLive = match.status === 'Live';

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700 overflow-hidden cursor-pointer transition-all duration-300"
    >
      {/* Featured Badge */}
      {match.featured && (
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 bg-gradient-to-r from-yellow-600 to-yellow-700 text-white text-xs rounded-full font-medium">
            FEATURED
          </span>
        </div>
      )}

      {/* Animated background effect on hover */}
      {isHovered && (
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-transparent animate-pulse"></div>
      )}

      {/* Series Name */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">{match.series}</span>
          {match.format && (
            <span className="text-xs px-2 py-1 bg-gray-800 text-gray-300 rounded">
              {match.format.toUpperCase()}
            </span>
          )}
        </div>
        <span className={`px-3 py-1 text-xs rounded-full border ${statusColors.border} ${statusColors.bg} ${statusColors.text}`}>
          {getStatusText(match.status)}
        </span>
      </div>

      {/* Teams and Scores */}
      <div className="space-y-5 mb-4">
        {match.teams.map((team, index) => (
          <div key={team.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full ${isLive && index === 0 ? 'bg-gradient-to-br from-red-900/30 to-gray-700' : 'bg-gray-700'} flex items-center justify-center`}>
                {team.logo ? (
                  <img src={team.logo} alt={team.name} className="w-6 h-6" />
                ) : (
                  <span className="text-white font-bold text-sm">{team.code}</span>
                )}
              </div>
              <div>
                <span className="text-white font-medium">{team.name}</span>
                {team.score && (
                  <div className="text-gray-400 text-sm">
                    {match.status === 'Completed' ? 'Scored' : ''} {team.score}
                    {team.overs && ` (${team.overs})`}
                  </div>
                )}
              </div>
            </div>
            {team.score && (
              <div className="text-right">
                <span className={`text-2xl font-bold ${isLive && index === 0 ? 'text-red-400' : 'text-white'}`}>
                  {team.score.split('/')[0]}
                </span>
                {team.score.includes('/') && (
                  <span className="text-gray-400 text-lg ml-1">
                    /{team.score.split('/')[1]}
                  </span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Result or Time */}
      <div className="pt-4 border-t border-gray-800">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-gray-400">
            <span className="text-blue-400">📍</span>
            <span className="truncate">{match.venue}</span>
          </div>
          <div className="text-gray-300">
            {match.status === 'Completed' ? (
              <span className="text-green-400 font-medium">{match.result || 'Match Ended'}</span>
            ) : match.status === 'Live' ? (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span>In Progress</span>
              </div>
            ) : (
              new Date(match.startTime).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })
            )}
          </div>
        </div>
      </div>

      {/* Man of the Match */}
      {match.manOfTheMatch && (
        <div className="mt-3 pt-3 border-t border-gray-800">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-yellow-400">⭐</span>
            <span className="text-gray-300">MOTM:</span>
            <span className="text-white font-medium">{match.manOfTheMatch}</span>
          </div>
        </div>
      )}

      {/* Action Button */}
      <Link href={`/matches/${match.id}`}>
        <motion.button
          whileTap={{ scale: 0.95 }}
          className={`mt-4 w-full py-3 rounded-lg font-medium transition-colors ${
            match.status === 'Live'
              ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white'
              : match.status === 'Completed'
              ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white'
              : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white'
          }`}
        >
          {match.status === 'Live' ? 'Watch Live' : 
           match.status === 'Completed' ? 'View Scorecard' : 
           'View Details'}
        </motion.button>
      </Link>
    </motion.div>
  );
}