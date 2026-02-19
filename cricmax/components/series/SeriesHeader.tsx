// app/components/series/SeriesHeader.tsx
'use client';

import { Series } from '../../../types/series';

interface SeriesHeaderProps {
  series: Series;
}

export default function SeriesHeader({ series }: SeriesHeaderProps) {
  
  const getStatusColor = (status: Series['status']) => {
    switch (status) {
      case 'Ongoing': return 'text-green-400 bg-green-900/30 border-green-700';
      case 'Upcoming': return 'text-blue-400 bg-blue-900/30 border-blue-700';
      case 'Completed': return 'text-gray-400 bg-gray-900/30 border-gray-700';
      case 'Cancelled': return 'text-red-400 bg-red-900/30 border-red-700';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const progress = series.status === 'Ongoing'
    ? (series.completedMatches / series.matches) * 100
    : series.status === 'Completed'
    ? 100
    : 0;

  return (
    <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700 mb-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Left Section */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <span className={`px-4 py-1.5 rounded-full text-sm font-medium border ${getStatusColor(series.status)}`}>
              {series.status}
            </span>
            <span className="px-4 py-1.5 bg-gray-800 text-gray-300 text-sm rounded-full">
              {series.format}
            </span>
            {series.hostCountry && (
              <span className="px-4 py-1.5 bg-gray-800 text-gray-300 text-sm rounded-full">
                📍 {series.hostCountry}
              </span>
            )}
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {series.name}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 text-gray-300">
            <div className="flex items-center gap-2">
              <span>{formatDate(series.startDate)}</span>
            </div>
            <span className="text-gray-600">—</span>
            <div className="flex items-center gap-2">
              <span>{formatDate(series.endDate)}</span>
            </div>
          </div>
        </div>

        {/* Right Section - Stats */}
        <div className="flex flex-wrap gap-6 lg:gap-10">
          <div className="text-center">
            <div className="text-3xl font-bold text-white">{series.matches}</div>
            <div className="text-gray-400 text-sm">Total Matches</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400">{series.teams.length}</div>
            <div className="text-gray-400 text-sm">Teams</div>
          </div>
          
          {series.status !== 'Upcoming' && (
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">{series.completedMatches}</div>
              <div className="text-gray-400 text-sm">Completed</div>
            </div>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      {series.status !== 'Upcoming' && series.status !== 'Cancelled' && (
        <div className="mt-8 pt-6 border-t border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Series Progress</span>
            <span className="text-white font-medium">
              {series.completedMatches}/{series.matches} matches completed
            </span>
          </div>
          <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Teams */}
      <div className="mt-8 pt-6 border-t border-gray-800">
        <h3 className="text-lg font-semibold text-white mb-4">Participating Teams</h3>
        <div className="flex flex-wrap gap-4">
          {series.teams.map((team) => (
            <div
              key={team.id}
              className="flex items-center gap-3 px-4 py-2 bg-gray-800/50 rounded-xl border border-gray-700"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                <span className="text-white text-sm font-bold">{team.code}</span>
              </div>
              <span className="text-white font-medium">{team.name}</span>
              {team.captain && (
                <span className="text-yellow-400 text-xs">© {team.captain}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}