// app/components/series/FixturesList.tsx
'use client';

import { SeriesMatch } from '../../../types/series';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface FixturesListProps {
  matches: SeriesMatch[];
  seriesName: string;
}

export default function FixturesList({ matches, seriesName }: FixturesListProps) {
  
  const getStatusBadge = (status: SeriesMatch['status']) => {
    switch (status) {
      case 'Live':
        return (
          <span className="flex items-center gap-1 px-3 py-1 bg-red-600 text-white text-xs rounded-full">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
            LIVE
          </span>
        );
      case 'Completed':
        return <span className="px-3 py-1 bg-green-600 text-white text-xs rounded-full">COMPLETED</span>;
      case 'Abandoned':
        return <span className="px-3 py-1 bg-gray-600 text-white text-xs rounded-full">ABANDONED</span>;
      default:
        return <span className="px-3 py-1 bg-blue-600 text-white text-xs rounded-full">UPCOMING</span>;
    }
  };

  const groupMatchesByDate = (matches: SeriesMatch[]) => {
    const grouped: { [key: string]: SeriesMatch[] } = {};
    
    matches.forEach(match => {
      const date = new Date(match.date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(match);
    });
    
    return grouped;
  };

  const groupedMatches = groupMatchesByDate(matches);

  return (
    <div className="space-y-8">
      {Object.entries(groupedMatches).map(([date, dayMatches]) => (
        <div key={date} className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
          {/* Date Header */}
          <div className="px-6 py-4 bg-gray-800/50 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-white">{date}</h3>
            <p className="text-gray-400 text-xs mt-1">{dayMatches.length} matches scheduled</p>
          </div>

          {/* Matches */}
          <div className="divide-y divide-gray-800">
            {dayMatches.map((match, index) => (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-6 hover:bg-gray-800/30 transition-colors"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  {/* Match Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      {match.matchNumber && (
                        <span className="text-gray-400 text-sm">Match #{match.matchNumber}</span>
                      )}
                      {getStatusBadge(match.status)}
                    </div>
                    
                    <h4 className="text-xl font-bold text-white mb-4">{match.title}</h4>
                    
                    {/* Teams */}
                    <div className="flex items-center gap-6">
                      {match.teams.map((team, idx) => (
                        <div key={team.id} className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                            <span className="text-white font-bold">{team.code}</span>
                          </div>
                          <div>
                            <div className="text-white font-medium">{team.name}</div>
                            {team.score && (
                              <div className="text-gray-300 text-sm">
                                {team.score} {team.overs && `(${team.overs})`}
                              </div>
                            )}
                          </div>
                          {idx === 0 && match.teams.length > 1 && (
                            <span className="text-gray-500 text-lg mx-2">vs</span>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Venue & Time */}
                    <div className="flex items-center gap-4 mt-4 text-sm">
                      <div className="flex items-center gap-1 text-gray-400">
                        <span>{match.venue}</span>
                      </div>
                      {match.time && (
                        <div className="flex items-center gap-1 text-gray-400">
                          <span>{match.time}</span>
                        </div>
                      )}
                    </div>

                    {/* Result */}
                    {match.result && (
                      <div className="mt-4 text-green-400 font-medium text-sm">
                        {match.result}
                      </div>
                    )}

                    {/* Man of the Match */}
                    {match.manOfTheMatch && (
                      <div className="mt-2 flex items-center gap-2 text-sm">
                        <span className="text-gray-300">MOTM:</span>
                        <span className="text-white font-medium">{match.manOfTheMatch}</span>
                      </div>
                    )}
                  </div>

                  {/* Action Button */}
                  <Link
                    href={`/matches/${match.id}`}
                    className={`
                      px-6 py-3 rounded-lg font-medium text-center transition-all whitespace-nowrap
                      ${match.status === 'Live'
                        ? 'bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800'
                        : match.status === 'Completed'
                        ? 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800'
                        : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800'
                      }
                    `}
                  >
                    {match.status === 'Live' ? 'Watch Live' : 
                     match.status === 'Completed' ? 'View Scorecard' : 
                     'Match Details'}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ))}

      {matches.length === 0 && (
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-12 border border-gray-700 text-center">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-800 flex items-center justify-center">
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No Fixtures Available</h3>
          <p className="text-gray-400">There are no matches scheduled for this series yet.</p>
        </div>
      )}
    </div>
  );
}