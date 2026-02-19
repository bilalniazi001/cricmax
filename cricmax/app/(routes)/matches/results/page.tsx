// app/(routes)/matches/results/page.tsx - COMPLETE FIXED VERSION
'use client';

import { useState, useEffect } from 'react';
import MatchCard from '@/components/matches/MatchCard';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import ResultFilter from '@/components/matches/ResultFilter';
import { Match } from '../../../../../types/cricket';

export default function ResultsPage() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [filteredMatches, setFilteredMatches] = useState<Match[]>([]);
  const [selectedMonth, setSelectedMonth] = useState<string>('all');
  const [selectedFormat, setSelectedFormat] = useState<string>('all');
  const [selectedResult, setSelectedResult] = useState<string>('all');

  useEffect(() => {
    fetchResults();
  }, []);

  useEffect(() => {
    filterMatches();
  }, [matches, selectedMonth, selectedFormat, selectedResult]);

  const fetchResults = async () => {
    try {
      const response = await fetch('/api/matches/results');
      const data = await response.json();
      setMatches(data);
    } catch (error) {
      console.error('Error fetching results:', error);
    } finally {
      setLoading(false);
    }
  };

  // Helper function to get result type from string or object
  const getResultType = (result: string | { winner: string; margin: string; description: string; type?: 'won' | 'tied' | 'draw' | 'abandoned' } | undefined): string => {
    if (!result) return '';
    
    if (typeof result === 'string') {
      const lowerResult = result.toLowerCase();
      if (lowerResult.includes('tie') || lowerResult.includes('draw')) return 'tied';
      if (lowerResult.includes('abandon') || lowerResult.includes('cancel')) return 'abandoned';
      return 'won';
    } else {
      // It's an object
      return result.type || 'won';
    }
  };

  const filterMatches = () => {
    let filtered = [...matches];

    // Filter by month
    if (selectedMonth !== 'all') {
      filtered = filtered.filter(match => {
        const matchMonth = new Date(match.startTime).getMonth();
        return matchMonth.toString() === selectedMonth;
      });
    }

    // Filter by format
    if (selectedFormat !== 'all') {
      filtered = filtered.filter(match => 
        match.format.toLowerCase() === selectedFormat.toLowerCase()
      );
    }

    // Filter by result type
    if (selectedResult !== 'all') {
      filtered = filtered.filter(match => {
        const resultType = getResultType(match.result);
        return resultType === selectedResult;
      });
    }

    setFilteredMatches(filtered);
  };

  const months = [
    'All Months', 'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const formats = [
    { id: 'all', label: 'All Formats' },
    { id: 'Test', label: 'Test' },
    { id: 'ODI', label: 'ODI' },
    { id: 'T20', label: 'T20' },
  ];

  const resultTypes = [
    { id: 'all', label: 'All Results' },
    { id: 'won', label: 'Won' },
    { id: 'tied', label: 'Tied' },
    { id: 'draw', label: 'Draw' },
    { id: 'abandoned', label: 'Abandoned' },
  ];

  if (loading) {
    return <LoadingSpinner message="Loading match results..." />;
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

  // Count matches by format
  const testCount = matches.filter(m => m.format.toLowerCase() === 'test').length;
  const odiCount = matches.filter(m => m.format.toLowerCase() === 'odi').length;
  const t20Count = matches.filter(m => m.format.toLowerCase() === 't20').length;

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Match Results</h1>
        <p className="text-gray-400">
          Complete results and scorecards of completed cricket matches
        </p>
      </div>

      {/* Filters */}
      <ResultFilter
        months={months}
        formats={formats}
        resultTypes={resultTypes}
        selectedMonth={selectedMonth}
        selectedFormat={selectedFormat}
        selectedResult={selectedResult}
        onMonthChange={setSelectedMonth}
        onFormatChange={setSelectedFormat}
        onResultChange={setSelectedResult}
      />

      {/* Results Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-r from-blue-900/30 to-blue-800/20 rounded-xl p-4 border border-blue-800/30">
          <div className="text-2xl font-bold text-blue-400 mb-1">
            {matches.length}
          </div>
          <div className="text-gray-300 text-sm">Total Matches</div>
        </div>
        <div className="bg-gradient-to-r from-gray-800 to-gray-900/50 rounded-xl p-4 border border-gray-700">
          <div className="text-2xl font-bold text-white mb-1">{testCount}</div>
          <div className="text-gray-300 text-sm">Test Matches</div>
        </div>
        <div className="bg-gradient-to-r from-gray-800 to-gray-900/50 rounded-xl p-4 border border-gray-700">
          <div className="text-2xl font-bold text-white mb-1">{odiCount}</div>
          <div className="text-gray-300 text-sm">ODI Matches</div>
        </div>
        <div className="bg-gradient-to-r from-gray-800 to-gray-900/50 rounded-xl p-4 border border-gray-700">
          <div className="text-2xl font-bold text-white mb-1">{t20Count}</div>
          <div className="text-gray-300 text-sm">T20 Matches</div>
        </div>
      </div>

      {/* Matches Grid */}
      {filteredMatches.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMatches.map((match) => (
            <MatchCard 
              key={match.id} 
              match={transformForMatchCard(match)} 
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-900/30 rounded-2xl border border-gray-800">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-800 flex items-center justify-center">
            <span className="text-4xl">📊</span>
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">No Results Found</h3>
          <p className="text-gray-400 mb-6">
            No match results found for the selected filters
          </p>
          <button
            onClick={() => {
              setSelectedMonth('all');
              setSelectedFormat('all');
              setSelectedResult('all');
            }}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      )}

      {/* Featured Results */}
      {matches.length > 0 && (
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-white mb-6">Featured Results</h3>
          <div className="space-y-6">
            {matches
              .filter(m => m.featured)
              .slice(0, 3)
              .map((match) => {
                const resultText = typeof match.result === 'object' 
                  ? `${match.result.winner} won by ${match.result.margin}`
                  : match.result;

                const winnerName = typeof match.result === 'object' 
                  ? match.result.winner
                  : 'No result';

                return (
                  <div
                    key={match.id}
                    className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700 hover:border-blue-600 transition-colors"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="text-sm text-gray-400 bg-gray-800 px-3 py-1 rounded-full">
                            {match.series}
                          </span>
                          <span className="text-sm text-blue-400">{match.format}</span>
                          <span className="text-sm text-green-400">FEATURED</span>
                        </div>
                        
                        <h4 className="text-2xl font-bold text-white mb-4">{match.title}</h4>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                          <div>
                            <div className="text-sm text-gray-400">Venue</div>
                            <div className="text-white">{match.venue}</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-400">Date</div>
                            <div className="text-white">
                              {new Date(match.startTime).toLocaleDateString()}
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-400">Result</div>
                            <div className="text-white font-medium">
                              {resultText || 'No result'}
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-400">Man of the Match</div>
                            <div className="text-yellow-400">{match.manOfTheMatch || 'TBD'}</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-6">
                          {match.teams.map((team) => (
                            <div key={team.id} className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center">
                                <span className="text-white font-bold">{team.code}</span>
                              </div>
                              <div>
                                <div className="text-white font-semibold">{team.name}</div>
                                <div className="text-gray-300">{team.score || 'TBD'}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <a
                        href={`/matches/${match.id}`}
                        className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all font-medium"
                      >
                        View Full Scorecard
                      </a>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* Load More */}
      {filteredMatches.length > 9 && (
        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors border border-gray-700">
            Load More Results
          </button>
        </div>
      )}
    </div>
  );
}