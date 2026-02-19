// app/(routes)/matches/page.tsx
import MatchCard from '@/components/matches/MatchCard';
import LiveScoreCard from '@/components/matches/LiveScoreCard';
import { getLiveMatches, getUpcomingMatches, getRecentMatches } from '@/lib/api';

export default async function MatchesPage() {
  let liveMatches = [];
  let upcomingMatches = [];
  let recentMatches = [];

  try {
    [liveMatches, upcomingMatches, recentMatches] = await Promise.all([
      getLiveMatches(),
      getUpcomingMatches(),
      getRecentMatches(),
    ]);
  } catch (error) {
    console.error('Failed to fetch matches:', error);
  }

  const formatMatchCard = (match: any) => ({
    id: match.id,
    title: match.title,
    status: match.status,
    teams: [
      { name: match.homeTeam.name, shortCode: match.homeTeam.shortCode },
      { name: match.awayTeam.name, shortCode: match.awayTeam.shortCode },
    ],
    venue: match.venue,
    startTime: match.startTime,
    series: match.series,
    format: match.format,
    result: match.result,
    manOfTheMatch: match.manOfTheMatch,
  });

  return (
    <>
      {/* Live Matches Section */}
      {liveMatches && liveMatches.length > 0 && (
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-white">Live Matches</h2>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-red-400 font-medium text-sm">LIVE NOW</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {liveMatches.slice(0, 6).map((match: any) => (
              <div key={match.id} className="bg-[#1a1a2e] border border-red-500/30 rounded-lg p-4">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-gray-400 text-sm">{match.series}</p>
                    <h3 className="text-white font-bold">{match.title}</h3>
                  </div>
                  <span className="badge-live">LIVE</span>
                </div>
                <div className="text-center py-4 border-t border-gray-700">
                  <p className="text-gray-400 text-sm">{match.venue}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Upcoming Matches */}
      {upcomingMatches && upcomingMatches.length > 0 && (
        <section className="my-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Upcoming Matches</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingMatches.slice(0, 6).map((match: any) => (
              <div key={match.id} className="bg-[#1a1a2e] border border-gray-700 rounded-lg p-4 hover:border-blue-600 transition">
                <div className="mb-4">
                  <p className="text-gray-400 text-sm">{match.series}</p>
                  <h3 className="text-white font-bold">{match.title}</h3>
                  <p className="text-blue-400 text-sm font-medium">{match.format}</p>
                </div>
                <div className="text-center py-4 border-t border-gray-700">
                  <p className="text-gray-400 text-sm">{match.venue}</p>
                  <p className="text-gray-500 text-xs mt-2">
                    {new Date(match.startTime).toLocaleDateString()}
                  </p>
                </div>
                <div className="badge-upcoming mt-4 text-center">Upcoming</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recent Results */}
      {recentMatches && recentMatches.length > 0 && (
        <section className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Recent Results</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentMatches.slice(0, 6).map((match: any) => (
              <div key={match.id} className="bg-[#1a1a2e] border border-gray-700 rounded-lg p-4">
                <div className="mb-4">
                  <p className="text-gray-400 text-sm">{match.series}</p>
                  <h3 className="text-white font-bold">{match.title}</h3>
                </div>
                <div className="text-center py-4 border-t border-gray-700">
                  <p className="text-gray-300 text-sm">{match.result || 'Match Completed'}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* No Data Message */}
      {!liveMatches?.length && !upcomingMatches?.length && !recentMatches?.length && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">No matches available. Create matches from the admin panel.</p>
          <a href="/admin/matches" className="text-blue-400 hover:text-blue-300 mt-4 inline-block">
            Go to Admin Panel →
          </a>
        </div>
      )}
    </>
  );
}