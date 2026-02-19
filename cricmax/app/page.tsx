'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import { Match } from '../../types/cricket';

export default function Home() {
  const [liveMatches, setLiveMatches] = useState<Match[]>([]);
  const [upcomingMatches, setUpcomingMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMatches();
    const interval = setInterval(fetchMatches, 100000);
    return () => clearInterval(interval);
  }, []);

  const fetchMatches = async () => {
    try {
      console.log('🔵 [HomePage] Fetching from Cricbuzz API...');
      const cricbuzzRes = await fetch('/api/cricbuzz/current');
      const cricbuzzData = await cricbuzzRes.json();
      
      console.log('🔵 [HomePage] Cricbuzz response:', cricbuzzData);

      if (Array.isArray(cricbuzzData) && cricbuzzData.length > 0) {
        console.log('✅ [HomePage] Got real Cricbuzz data:', cricbuzzData.length, 'matches');
        setLiveMatches(cricbuzzData);
        setLoading(false);
        return;
      }

      // Fallback to local database
      console.log('⚠️ [HomePage] No Cricbuzz data, falling back to local matches');
      const res = await fetch('/api/matches');
      const data = await res.json();
      
      const live = data.filter((m: Match) => m.status === 'Live');
      const upcoming = data.filter((m: Match) => m.status === 'Upcoming').slice(0, 3);
      
      setLiveMatches(live);
      setUpcomingMatches(upcoming);
    } catch (error) {
      console.error('❌ [HomePage] Failed to fetch matches:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] to-[#1a1a2e] text-white">
      <Header />

      <section className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-b border-gray-800 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Live Cricket Updates</h2>
          <p className="text-gray-300 text-lg">Stay updated with live scores, statistics, and match details</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <h3 className="text-3xl font-bold">Live Matches</h3>
          </div>
          {liveMatches.length > 0 && (
            <span className="text-red-500 text-sm font-semibold animate-pulse">
              {liveMatches.length} Match{liveMatches.length !== 1 ? 'es' : ''} Live
            </span>
          )}
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-blue-300 rounded-full animate-spin"></div>
          </div>
        ) : liveMatches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {liveMatches.map((match) => (
              <a
                key={match.id}
                href={`/matches/${match.id}`}
                className="group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                {/* Card Header - Series Info */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                      <span className="text-white text-xs font-semibold">LIVE</span>
                    </div>
                    <span className="text-white text-xs font-medium">{match.series}</span>
                  </div>
                  <p className="text-white text-xs mt-1 opacity-90">{match.venue}</p>
                </div>

                {/* Teams and Scores */}
                <div className="p-6 space-y-6">
                  {match.teams && match.teams.length >= 2 && (
                    <>
                      {/* Team 1 */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                            {match.teams[0].name}
                          </h4>
                          <span className="text-xs text-gray-500 dark:text-gray-400">{match.teams[0].code}</span>
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-bold text-gray-900 dark:text-white">{match.teams[0].score}</span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">({match.teams[0].overs})</span>
                        </div>
                      </div>

                      {/* Divider */}
                      <div className="flex items-center gap-3 py-2">
                        <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700"></div>
                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">vs</span>
                        <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700"></div>
                      </div>

                      {/* Team 2 */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                            {match.teams[1].name}
                          </h4>
                          <span className="text-xs text-gray-500 dark:text-gray-400">{match.teams[1].code}</span>
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl font-bold text-gray-900 dark:text-white">{match.teams[1].score}</span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">({match.teams[1].overs})</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Footer - Run Rate and Format */}
                {match.currentScore && (
                  <div className="px-6 py-4 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Run Rate</p>
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{match.currentScore.runRate.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Format</p>
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{match.format}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* View Details Link */}
                <div className="px-6 py-3 bg-blue-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700 text-center">
                  <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300">
                    View Full Details
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-12 text-center mb-12">
            <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">No live matches at the moment</p>
            <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">Check upcoming matches below</p>
          </div>
        )}
      </section>

      {upcomingMatches.length > 0 && (
        <section className="container mx-auto px-4 py-12 border-t border-gray-800">
          <h3 className="text-3xl font-bold mb-8">Upcoming Matches</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingMatches.map((match) => (
              <a
                key={match.id}
                href={`/matches/${match.id}`}
                className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-6 hover:border-purple-500 transition-all duration-300 cursor-pointer hover:shadow-lg hover:shadow-purple-500/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-purple-400 bg-purple-500/20 px-3 py-1 rounded-full">
                    UPCOMING
                  </span>
                  <span className="text-xs text-gray-400">{match.venue}</span>
                </div>

                <div className="space-y-3">
                  {match.teams && match.teams.length >= 2 && (
                    <>
                      <h4 className="font-semibold text-white group-hover:text-purple-400 transition">
                        {match.teams[0].name} vs {match.teams[1].name}
                      </h4>
                      <div className="text-sm text-gray-400">
                        <p>Location: {match.venue}</p>
                        <p>
                          Date: {new Date(match.startTime).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-gray-400 pt-4 border-t border-gray-700">
                  <span>{match.format} • {match.series}</span>
                  <span className="text-purple-400 group-hover:text-purple-300">View Details →</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="container mx-auto px-4 py-12 border-t border-gray-800">
        <h3 className="text-3xl font-bold mb-8">Featured</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a href="/news" className="group bg-gradient-to-br from-blue-600/20 to-blue-900/20 border border-blue-700/50 rounded-xl p-8 hover:border-blue-500 transition-all duration-300 cursor-pointer hover:shadow-lg hover:shadow-blue-500/20">
            <h4 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition">Latest News</h4>
            <p className="text-gray-400">Stay updated with the latest cricket news and updates</p>
            <span className="inline-block mt-4 text-blue-400 group-hover:text-blue-300">Read More →</span>
          </a>

          <a href="/stats" className="group bg-gradient-to-br from-purple-600/20 to-purple-900/20 border border-purple-700/50 rounded-xl p-8 hover:border-purple-500 transition-all duration-300 cursor-pointer hover:shadow-lg hover:shadow-purple-500/20">
            <h4 className="text-2xl font-bold mb-3 group-hover:text-purple-400 transition">Player Stats</h4>
            <p className="text-gray-400">Explore player statistics and performance records</p>
            <span className="inline-block mt-4 text-purple-400 group-hover:text-purple-300">View Stats →</span>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
