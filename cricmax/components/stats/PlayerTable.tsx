// app/components/stats/PlayerTable.tsx
'use client';

import { Player } from '../../../types/stats';
import Link from 'next/link';
import { ReactNode } from 'react';

interface PlayerTableProps {
  players: Player[];
  category: 'batting' | 'bowling' | 'allrounder';
  format: string;
}

interface Column {
  key: string;
  label: string;
  align?: 'left' | 'center' | 'right';
}

export default function PlayerTable({ players, category, format }: PlayerTableProps) {
  
  const getBattingColumns = (): Column[] => [
    { key: 'ranking', label: 'Rank', align: 'center' },
    { key: 'player', label: 'Player', align: 'left' },
    { key: 'team', label: 'Team', align: 'left' },
    { key: 'matches', label: 'Mat', align: 'center' },
    { key: 'innings', label: 'Inns', align: 'center' },
    { key: 'runs', label: 'Runs', align: 'right' },
    { key: 'average', label: 'Avg', align: 'right' },
    { key: 'strikeRate', label: 'SR', align: 'right' },
    { key: 'centuries', label: '100s', align: 'center' },
    { key: 'fifties', label: '50s', align: 'center' },
    { key: 'highest', label: 'HS', align: 'right' },
  ];

  const getBowlingColumns = (): Column[] => [
    { key: 'ranking', label: 'Rank', align: 'center' },
    { key: 'player', label: 'Player', align: 'left' },
    { key: 'team', label: 'Team', align: 'left' },
    { key: 'matches', label: 'Mat', align: 'center' },
    { key: 'innings', label: 'Inns', align: 'center' },
    { key: 'wickets', label: 'Wkts', align: 'right' },
    { key: 'average', label: 'Avg', align: 'right' },
    { key: 'economy', label: 'Econ', align: 'right' },
    { key: 'strikeRate', label: 'SR', align: 'right' },
    { key: 'fiveWickets', label: '5w', align: 'center' },
    { key: 'bestBowling', label: 'BBI', align: 'right' },
  ];

  const columns: Column[] = category === 'batting' ? getBattingColumns() : 
                  category === 'bowling' ? getBowlingColumns() : 
                  getBattingColumns();

  const formatValue = (player: Player, key: string): ReactNode => {
    switch (key) {
      case 'player':
        return (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
              <span className="text-white text-xs font-medium">
                {player.name.charAt(0)}
              </span>
            </div>
            <Link 
              href={`/stats/players/${player.id}`}
              className="text-white hover:text-blue-400 font-medium transition-colors"
            >
              {player.name}
            </Link>
          </div>
        );
      
      case 'team':
        return <span className="text-gray-300 font-medium">{player.teamCode}</span>;
      
      case 'matches':
        return <span className="text-white">{player.battingStats.matches}</span>;
      
      case 'innings':
        return <span className="text-white">{player.battingStats.innings}</span>;
      
      case 'runs':
        return <span className="text-white font-semibold">{player.battingStats.runs.toLocaleString()}</span>;
      
      case 'average':
        return <span className="text-white">{player.battingStats.average.toFixed(2)}</span>;
      
      case 'strikeRate':
        return <span className="text-white">{player.battingStats.strikeRate.toFixed(2)}</span>;
      
      case 'centuries':
        return <span className="text-yellow-400 font-bold">{player.battingStats.centuries}</span>;
      
      case 'fifties':
        return <span className="text-blue-400 font-bold">{player.battingStats.fifties}</span>;
      
      case 'highest':
        return <span className="text-white font-semibold">{player.battingStats.highestScore}</span>;
      
      case 'wickets':
        return <span className="text-white font-semibold">{player.bowlingStats.wickets}</span>;
      
      case 'economy':
        return <span className="text-white">{player.bowlingStats.economy.toFixed(2)}</span>;
      
      case 'fiveWickets':
        return <span className="text-red-400 font-bold">{player.bowlingStats.fiveWickets}</span>;
      
      case 'bestBowling':
        return <span className="text-white">{player.bowlingStats.bestBowling}</span>;
      
      case 'ranking':
        return (
          <div className="flex items-center justify-center gap-1">
            <span className="text-white font-bold">#{player.ranking}</span>
            {player.trendingChange === 'up' && (
              <span className="text-green-400 text-lg">↑</span>
            )}
            {player.trendingChange === 'down' && (
              <span className="text-red-400 text-lg">↓</span>
            )}
          </div>
        );
      
      default:
        // Handle case when key doesn't match any case
        return <span className="text-white">-</span>;
    }
  };

  // Don't render if no players
  if (!players || players.length === 0) {
    return (
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-8 text-center">
        <p className="text-gray-400">No player data available</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-800 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">
            {category === 'batting' ? 'Batting Rankings' : 
             category === 'bowling' ? 'Bowling Rankings' : 
             'All-rounder Rankings'}
          </h3>
          <p className="text-gray-400 text-xs mt-1">
            ICC {format} Rankings • Updated Daily
          </p>
        </div>
        <span className="text-gray-400 text-sm">
          {players.length} player{players.length !== 1 ? 's' : ''}
        </span>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-800/50">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`
                    px-4 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider
                    ${col.align === 'right' ? 'text-right' : 
                      col.align === 'center' ? 'text-center' : 
                      'text-left'
                    }
                  `}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          
          <tbody className="divide-y divide-gray-800">
            {players.map((player, index) => (
              <tr 
                key={player.id} 
                className={`
                  hover:bg-gray-800/50 transition-colors
                  ${index < 3 ? 'bg-blue-900/10' : ''}
                `}
              >
                {columns.map((col) => (
                  <td
                    key={`${player.id}-${col.key}`}
                    className={`
                      px-4 py-3 text-sm
                      ${col.align === 'right' ? 'text-right' : 
                        col.align === 'center' ? 'text-center' : 
                        'text-left'
                      }
                    `}
                  >
                    {formatValue(player, col.key)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Top 3 Badge & Info */}
      <div className="px-6 py-3 bg-gray-800/30 border-t border-gray-800 text-xs">
        <div className="flex flex-wrap items-center gap-4 text-gray-400">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
            <span>Rank 1-3</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-green-400 text-lg">↑</span>
            <span>Moving up</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-red-400 text-lg">↓</span>
            <span>Moving down</span>
          </div>
          <div className="flex items-center gap-1 ml-auto">
            <span className="text-gray-500">* Rankings based on ICC criteria</span>
          </div>
        </div>
      </div>
    </div>
  );
}