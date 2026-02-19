// app/components/series/SeriesCard.tsx
'use client';

import { Series } from '../../../types/series';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface SeriesCardProps {
  series: Series;
}

export default function SeriesCard({ series }: SeriesCardProps) {
  
  const getStatusColor = (status: Series['status']) => {
    switch (status) {
      case 'Ongoing':
        return {
          bg: 'bg-green-900/30',
          text: 'text-green-400',
          border: 'border-green-700',
          dot: 'bg-green-500',
          pulse: 'animate-pulse'
        };
      case 'Upcoming':
        return {
          bg: 'bg-blue-900/30',
          text: 'text-blue-400',
          border: 'border-blue-700',
          dot: 'bg-blue-500',
          pulse: ''
        };
      case 'Completed':
        return {
          bg: 'bg-gray-900/30',
          text: 'text-gray-400',
          border: 'border-gray-700',
          dot: 'bg-gray-500',
          pulse: ''
        };
      case 'Cancelled':
        return {
          bg: 'bg-red-900/30',
          text: 'text-red-400',
          border: 'border-red-700',
          dot: 'bg-red-500',
          pulse: ''
        };
    }
  };

  const status = getStatusColor(series.status);
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const progress = series.status === 'Ongoing'
    ? (series.completedMatches / series.matches) * 100
    : series.status === 'Completed'
    ? 100
    : 0;

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="group bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 hover:border-blue-600 transition-all duration-300 overflow-hidden"
    >
      <Link href={`/series/${series.id}`}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${status.border} ${status.bg} ${status.text}`}>
                  {series.status}
                </span>
                <span className="px-3 py-1 bg-gray-800 text-gray-300 text-xs rounded-full">
                  {series.format}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-2">
                {series.name}
              </h3>
              <p className="text-gray-400 text-sm mt-1">{series.shortName}</p>
            </div>
            
            {series.status === 'Ongoing' && (
              <div className="flex items-center gap-1.5">
                <div className={`w-2 h-2 ${status.dot} rounded-full ${status.pulse}`}></div>
                <span className="text-green-400 text-xs font-medium">LIVE</span>
              </div>
            )}
          </div>

          {/* Teams */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex -space-x-2">
              {series.teams.slice(0, 4).map((team) => (
                <div
                  key={team.id}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 border-2 border-gray-900 flex items-center justify-center"
                  title={team.name}
                >
                  <span className="text-white text-sm font-bold">{team.code}</span>
                </div>
              ))}
              {series.teams.length > 4 && (
                <div className="w-10 h-10 rounded-full bg-gray-800 border-2 border-gray-900 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">+{series.teams.length - 4}</span>
                </div>
              )}
            </div>
            
            <div className="text-right">
              <div className="text-white font-semibold">{series.matches} Matches</div>
              <div className="text-gray-400 text-xs">
                {formatDate(series.startDate)} - {formatDate(series.endDate)}
              </div>
            </div>
          </div>

          {/* Progress Bar (for ongoing/completed) */}
          {series.status !== 'Upcoming' && series.status !== 'Cancelled' && (
            <div className="mb-4">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-gray-400">Progress</span>
                <span className="text-white font-medium">
                  {series.completedMatches}/{series.matches} Matches
                </span>
              </div>
              <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Stats */}
          {series.status === 'Completed' && (series.topRunScorer || series.topWicketTaker) && (
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-800">
              {series.topRunScorer && (
                <div>
                  <div className="text-gray-400 text-xs mb-1">🏏 Top Run Scorer</div>
                  <div className="text-white text-sm font-medium">{series.topRunScorer.player}</div>
                  <div className="text-yellow-400 text-sm font-bold">{series.topRunScorer.runs} runs</div>
                </div>
              )}
              {series.topWicketTaker && (
                <div>
                  <div className="text-gray-400 text-xs mb-1">🎯 Top Wicket Taker</div>
                  <div className="text-white text-sm font-medium">{series.topWicketTaker.player}</div>
                  <div className="text-red-400 text-sm font-bold">{series.topWicketTaker.wickets} wickets</div>
                </div>
              )}
            </div>
          )}

          {/* Player of Series */}
          {series.playerOfSeries && (
            <div className="mt-4 pt-4 border-t border-gray-800">
              <div className="flex items-center gap-2">
                <span className="text-yellow-400 text-lg">⭐</span>
                <span className="text-gray-300 text-sm">Player of the Series:</span>
                <span className="text-white font-medium">{series.playerOfSeries}</span>
              </div>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}