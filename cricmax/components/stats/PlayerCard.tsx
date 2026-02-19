// app/components/stats/PlayerCard.tsx
'use client';

import { Player } from '../../../types/stats';
import Link from 'next/link';

interface PlayerCardProps {
  player: Player;
  showStats?: boolean;
}

export default function PlayerCard({ player, showStats = true }: PlayerCardProps) {
  
  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Batsman': return 'from-red-600 to-red-700';
      case 'Bowler': return 'from-blue-600 to-blue-700';
      case 'All-rounder': return 'from-green-600 to-green-700';
      case 'Wicket-keeper': return 'from-yellow-600 to-yellow-700';
      default: return 'from-gray-600 to-gray-700';
    }
  };

  const getTrendingIcon = (change?: 'up' | 'down' | 'same') => {
    switch (change) {
      case 'up': return '📈';
      case 'down': return '📉';
      case 'same': return '➡️';
      default: return '';
    }
  };

  return (
    <Link 
      href={`/stats/players/${player.id}`}
      className="group block bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 hover:border-blue-600 transition-all duration-300 hover:scale-[1.02] overflow-hidden"
    >
      {/* Header with role color */}
      <div className={`h-2 bg-gradient-to-r ${getRoleColor(player.role)}`}></div>
      
      <div className="p-6">
        {/* Player Info */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center border-2 border-gray-600">
                <span className="text-white text-2xl font-bold">
                  {player.avatar ? '👤' : player.name.charAt(0)}
                </span>
              </div>
              <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-r ${getRoleColor(player.role)} flex items-center justify-center text-xs border-2 border-gray-900`}>
                #{player.ranking}
              </div>
            </div>
            
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                  {player.name}
                </h3>
                {player.isTrending && (
                  <span className="text-sm">{getTrendingIcon(player.trendingChange)}</span>
                )}
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-gray-400 text-sm">{player.team}</span>
                <span className="text-gray-600">•</span>
                <span className="text-gray-400 text-sm">{player.role}</span>
              </div>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-400">#{player.ranking}</div>
            <div className="text-gray-500 text-xs">ICC Ranking</div>
          </div>
        </div>

        {/* Stats */}
        {showStats && (
          <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-800">
            {/* Batting Stats */}
            <div>
              <h4 className="text-xs font-medium text-gray-400 mb-3">Batting</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-xs">Matches</span>
                  <span className="text-white text-sm font-semibold">{player.battingStats.matches}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-xs">Runs</span>
                  <span className="text-white text-sm font-semibold">{player.battingStats.runs.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-xs">Average</span>
                  <span className="text-white text-sm font-semibold">{player.battingStats.average.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-xs">SR</span>
                  <span className="text-white text-sm font-semibold">{player.battingStats.strikeRate.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-xs">100s</span>
                  <span className="text-yellow-400 text-sm font-semibold">{player.battingStats.centuries}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-xs">50s</span>
                  <span className="text-blue-400 text-sm font-semibold">{player.battingStats.fifties}</span>
                </div>
              </div>
            </div>

            {/* Bowling Stats - Only for bowlers/all-rounders */}
            {player.role !== 'Batsman' && (
              <div>
                <h4 className="text-xs font-medium text-gray-400 mb-3">Bowling</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-xs">Matches</span>
                    <span className="text-white text-sm font-semibold">{player.bowlingStats.matches}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-xs">Wickets</span>
                    <span className="text-white text-sm font-semibold">{player.bowlingStats.wickets}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-xs">Average</span>
                    <span className="text-white text-sm font-semibold">{player.bowlingStats.average.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-xs">Economy</span>
                    <span className="text-white text-sm font-semibold">{player.bowlingStats.economy.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-xs">5W</span>
                    <span className="text-red-400 text-sm font-semibold">{player.bowlingStats.fiveWickets}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-xs">BBI</span>
                    <span className="text-white text-sm font-semibold">{player.bowlingStats.bestBowling}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Rating */}
        <div className="mt-6 pt-4 border-t border-gray-800">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-sm">Overall Rating</span>
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                  style={{ width: `${(player.overallRating / 10) * 100}%` }}
                ></div>
              </div>
              <span className="text-white font-bold">{player.overallRating}/10</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}