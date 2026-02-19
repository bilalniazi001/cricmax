// app/(routes)/matches/upcoming/page.tsx - COMPLETE FIXED VERSION
'use client';

import { useState, useEffect } from 'react';
import MatchCard from '@/components/matches/MatchCard';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import CalendarView from '@/components/matches/CalendarView';
import { Match } from '../../../../../types/cricket';

export default function UpcomingMatchesPage() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'grid' | 'list' | 'calendar'>('grid');
  const [selectedDate, setSelectedDate] = useState<string>('all');
  const [selectedSeries, setSelectedSeries] = useState<string>('all');

  useEffect(() => {
    fetchUpcomingMatches();
  }, []);

  const fetchUpcomingMatches = async () => {
    try {
      const response = await fetch('/api/matches/upcoming');
      const data = await response.json();
      setMatches(data);
    } catch (error) {
      console.error('Error fetching upcoming matches:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredMatches = matches.filter(match => {
    if (selectedDate !== 'all') {
      const matchDate = new Date(match.startTime).toDateString();
      const selected = new Date(selectedDate).toDateString();
      if (matchDate !== selected) return false;
    }
    
    if (selectedSeries !== 'all' && match.series !== selectedSeries) {
      return false;
    }
    
    return true;
  });

  const seriesList = Array.from(new Set(matches.map(m => m.series)));

  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  if (loading) {
    return <LoadingSpinner message="Loading upcoming matches..." />;
  }

  // Transform function for MatchCard
  const transformForMatchCard = (match: Match) => ({
    id: match.id,
    title: match.title,
    status: match.status,
    teams: match.teams,
    venue: match.venue,
    startTime: match.startTime,
    series: match.series,
    format: match.format,
    result: typeof match.result === 'object' 
      ? `${match.result.winner} won by ${match.result.margin}`
      : match.result,
    manOfTheMatch: match.manOfTheMatch,
    featured: match.featured
  });

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Upcoming Matches</h1>
        <p className="text-gray-400">
          Schedule of all upcoming cricket matches and tournaments
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col lg:flex-row gap-6 mb-8">
        {/* View Toggle */}
        <div className="flex items-center gap-2 bg-gray-900 p-2 rounded-xl">
          {(['grid', 'list', 'calendar'] as const).map((viewType) => (
            <button
              key={viewType}
              onClick={() => setView(viewType)}
              className={`px-4 py-2 rounded-lg font-medium capitalize transition-all duration-300 ${
                view === viewType
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {viewType}
            </button>
          ))}
        </div>

        {/* Date Filters */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setSelectedDate('all')}
            className={`px-4 py-2 rounded-lg font-medium ${
              selectedDate === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            All Dates
          </button>
          <button
            onClick={() => setSelectedDate(today)}
            className={`px-4 py-2 rounded-lg font-medium ${
              selectedDate === today
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            Today
          </button>
          <button
            onClick={() => setSelectedDate(tomorrow)}
            className={`px-4 py-2 rounded-lg font-medium ${
              selectedDate === tomorrow
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            Tomorrow
          </button>
          <input
            type="date"
            value={selectedDate !== 'all' && selectedDate !== today && selectedDate !== tomorrow ? selectedDate : ''}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700"
          />
        </div>

        {/* Series Filter */}
        <select
          value={selectedSeries}
          onChange={(e) => setSelectedSeries(e.target.value)}
          className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700"
        >
          <option value="all">All Series</option>
          {seriesList.map((series) => (
            <option key={series} value={series}>
              {series}
            </option>
          ))}
        </select>
      </div>

      {/* Matches Count */}
      <div className="flex items-center justify-between mb-6 p-4 bg-gray-900/50 rounded-xl">
        <div className="text-gray-300">
          Showing <span className="font-bold text-white">{filteredMatches.length}</span> matches
        </div>
        <div className="text-gray-400 text-sm">
          Total upcoming matches: {matches.length}
        </div>
      </div>

      {/* Content based on view */}
      {view === 'calendar' ? (
        <CalendarView matches={matches} />
      ) : view === 'list' ? (
        <div className="space-y-4">
          {filteredMatches.map((match) => (
            <div
              key={match.id}
              className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700 hover:border-blue-600 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-sm text-gray-400 bg-gray-800 px-3 py-1 rounded-full">
                      {match.series}
                    </span>
                    <span className="text-sm text-blue-400">{match.format}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{match.title}</h3>
                  <div className="flex items-center gap-4 text-gray-400">
                    <span>📍 {match.venue}</span>
                    <span>⏰ {new Date(match.startTime).toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="text-2xl font-bold text-white mb-2">
                    {new Date(match.startTime).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </div>
                  <a
                    href={`/matches/${match.id}`}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    View Details
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMatches.map((match) => (
            <MatchCard 
              key={match.id} 
              match={transformForMatchCard(match)} 
            />
          ))}
        </div>
      )}

      {/* Empty State */}
      {filteredMatches.length === 0 && (
        <div className="text-center py-16">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-800 flex items-center justify-center">
            <span className="text-4xl">📅</span>
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">No Upcoming Matches</h3>
          <p className="text-gray-400 mb-6">
            There are no matches scheduled for the selected criteria
          </p>
          <button
            onClick={() => {
              setSelectedDate('all');
              setSelectedSeries('all');
            }}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Schedule Summary */}
      <div className="mt-12 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700">
        <h3 className="text-xl font-bold text-white mb-6">Schedule Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {seriesList.slice(0, 4).map((series) => {
            const seriesMatches = matches.filter(m => m.series === series);
            return (
              <div key={series} className="bg-gray-800/50 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-white mb-4">{series}</h4>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Total Matches</span>
                    <span className="text-white font-medium">{seriesMatches.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Next Match</span>
                    <span className="text-blue-400">
                      {seriesMatches.length > 0 
                        ? new Date(seriesMatches[0].startTime).toLocaleDateString()
                        : 'N/A'
                      }
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Format</span>
                    <span className="text-gray-300">
                      {seriesMatches[0]?.format || 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}