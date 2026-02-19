// app/(routes)/matches/[matchId]/page.tsx
'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect, useCallback } from 'react';
import MatchHeader from '@/components/matches/MatchHeader';
import MatchTabs from '@/components/matches/MatchTabs';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { Match } from '../../../../../types/cricket';

interface DbMatchLike {
  title?: string;
  teams?: unknown[];
  homeTeam?: { id?: string; name?: string; shortCode?: string; code?: string };
  awayTeam?: { id?: string; name?: string; shortCode?: string; code?: string };
  liveScore?: { homeTeamScore?: number; homeTeamOvers?: string; awayTeamScore?: number; awayTeamOvers?: string };
  venue?: string;
  startTime?: string;
  series?: string;
  format?: string;
  seriesId?: string;
  status?: string;
  [key: string]: unknown;
}

function normalizeDbMatch(m: DbMatchLike | null): Match | null {
  if (!m) return null;
  if (m.teams && Array.isArray(m.teams)) return m as unknown as Match;
  const home = m.homeTeam || {};
  const away = m.awayTeam || {};
  return {
    ...m,
    id: (m as { id?: string }).id || '',
    title: m.title || `${home.name || 'Team 1'} vs ${away.name || 'Team 2'}`,
    teams: [
      { id: home.id || '', name: home.name || 'Team 1', code: home.shortCode || home.code || 'T1', score: m.liveScore?.homeTeamScore?.toString(), overs: m.liveScore?.homeTeamOvers?.toString() },
      { id: away.id || '', name: away.name || 'Team 2', code: away.shortCode || away.code || 'T2', score: m.liveScore?.awayTeamScore?.toString(), overs: m.liveScore?.awayTeamOvers?.toString() },
    ],
    venue: m.venue || '',
    startTime: m.startTime || new Date().toISOString(),
    series: m.series || 'Series',
    format: (m.format || 'ODI') as Match['format'],
    seriesId: m.seriesId || '',
    status: (m.status === 'live' ? 'Live' : m.status === 'scheduled' ? 'Upcoming' : 'Completed') as Match['status'],
  } as Match;
}

interface HscardLike {
  matchInfo?: { team1?: { teamId?: string; teamName?: string; teamSName?: string }; team2?: { teamId?: string; teamName?: string; teamSName?: string }; venueInfo?: { ground?: string }; startDate?: string | number; seriesName?: string; matchFormat?: string; seriesId?: string; state?: string };
  match?: HscardLike['matchInfo'];
  matchScore?: { team1Score?: { inngs1?: { runs?: number; overs?: string; wickets?: number }; runs?: number; overs?: string; wickets?: number }; team2Score?: { inngs1?: { runs?: number; overs?: string; wickets?: number }; runs?: number; overs?: string; wickets?: number } };
  score?: HscardLike['matchScore'];
}

function normalizeHscardToMatch(matchId: string, raw: HscardLike): Match {
  const info = raw?.matchInfo || raw?.match || {};
  const score = raw?.matchScore || raw?.score || {};
  const t1 = info.team1 || {};
  const t2 = info.team2 || {};
  const s1 = score.team1Score?.inngs1 || score.team1Score || {};
  const s2 = score.team2Score?.inngs1 || score.team2Score || {};
  return {
    id: matchId,
    title: `${t1.teamName || 'Team 1'} vs ${t2.teamName || 'Team 2'}`,
    status: info.state === 'Complete' ? 'Completed' : 'Live',
    teams: [
      { id: t1.teamId || '1', name: t1.teamName || 'Team 1', code: t1.teamSName || 'T1', score: String(s1.runs ?? 0), overs: String(s1.overs ?? '0') },
      { id: t2.teamId || '2', name: t2.teamName || 'Team 2', code: t2.teamSName || 'T2', score: String(s2.runs ?? 0), overs: String(s2.overs ?? '0') },
    ],
    venue: info.venueInfo?.ground || 'Unknown',
    startTime: info.startDate ? new Date(Number(info.startDate)).toISOString() : new Date().toISOString(),
    series: info.seriesName || 'Series',
    format: (info.matchFormat || 'T20') as Match['format'],
    seriesId: String(info.seriesId || ''),
    currentScore: s2.runs != null ? { runs: s2.runs, wickets: s2.wickets ?? 0, overs: parseFloat(String(s2.overs)) || 0, runRate: 0 } : undefined,
  };
}

export default function MatchDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const matchId = params.matchId as string;
  
  const [match, setMatch] = useState<Match | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('scorecard');

  const fetchMatchDetails = useCallback(async () => {
    if (!matchId) return;
    try {
      const response = await fetch(`/api/matches/${matchId}`);
      if (response.ok) {
        const data = await response.json();
        setMatch(normalizeDbMatch(data));
        setLoading(false);
        return;
      }
      // Fallback: Cricbuzz hscard for live match IDs (e.g. from /api/cricbuzz/live)
      const hscardRes = await fetch(`/api/cricbuzz/mcenter/${matchId}/hscard`);
      if (!hscardRes.ok) throw new Error('Match not found');
      const hscard = await hscardRes.json();
      setMatch(normalizeHscardToMatch(matchId, hscard));
    } catch (error) {
      console.error('Error fetching match details:', error);
      router.push('/matches');
    } finally {
      setLoading(false);
    }
  }, [matchId, router]);

  useEffect(() => {
    if (matchId) fetchMatchDetails();
  }, [matchId, fetchMatchDetails]);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    // Update URL without page reload
    window.history.pushState({}, '', `/matches/${matchId}/${tab}`);
  };

  if (loading) {
    return <LoadingSpinner message="Loading match details..." />;
  }

  if (!match) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-white mb-4">Match Not Found</h2>
        <p className="text-gray-400 mb-6">The requested match could not be found.</p>
        <button
          type="button"
          onClick={() => router.push('/matches')}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Back to Matches
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Match Header */}
      <MatchHeader match={match as Parameters<typeof MatchHeader>[0]['match']} />

      {/* Navigation Tabs */}
      <MatchTabs 
        activeTab={activeTab} 
        onTabChange={handleTabChange}
        matchId={matchId}
      />

      {/* Tab Content */}
      <div className="mt-8">
        {activeTab === 'scorecard' && (
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700">
            <h3 className="text-xl font-bold text-white mb-6">Match Scorecard</h3>
            <div className="space-y-4">
              {match.teams && match.teams.map((team, idx) => (
                <div key={idx} className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-white text-lg">{team.name}</h4>
                    <span className="text-blue-400 font-bold text-lg">{team.score}/{team.overs}</span>
                  </div>
                  <p className="text-gray-400 text-sm">Overs: {team.overs}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'commentary' && (
          <div className="text-center py-12">
            <p className="text-gray-400 mb-4">Loading commentary...</p>
            <a
              href={`/matches/${matchId}/commentary`}
              className="text-blue-400 hover:text-blue-300"
            >
              Go to full commentary page
            </a>
          </div>
        )}
        {activeTab === 'squads' && (
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700">
            <h3 className="text-xl font-bold text-white mb-6">Team Squads</h3>
            <p className="text-gray-400">Squad information coming soon...</p>
          </div>
        )}
        {activeTab === 'stats' && (
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700">
            <h3 className="text-xl font-bold text-white mb-6">Match Statistics</h3>
            {match.currentScore && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                  <p className="text-gray-400 text-sm mb-2">Runs</p>
                  <p className="text-2xl font-bold text-white">{match.currentScore.runs}</p>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                  <p className="text-gray-400 text-sm mb-2">Wickets</p>
                  <p className="text-2xl font-bold text-white">{match.currentScore.wickets}</p>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                  <p className="text-gray-400 text-sm mb-2">Overs</p>
                  <p className="text-2xl font-bold text-white">{match.currentScore.overs}</p>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                  <p className="text-gray-400 text-sm mb-2">Run Rate</p>
                  <p className="text-2xl font-bold text-white">{match.currentScore.runRate}</p>
                </div>
              </div>
            )}
          </div>
        )}
        {activeTab === 'highlights' && (
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700">
            <h3 className="text-xl font-bold text-white mb-6">Match Highlights</h3>
            <div className="aspect-video bg-gray-900 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-blue-900/30 flex items-center justify-center">
                  <span className="text-3xl text-blue-400">▶</span>
                </div>
                <p className="text-gray-400">Highlights will be available after the match</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <a
          href={`/matches/${matchId}/scorecard`}
          className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700 hover:border-blue-600 transition-colors group"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-semibold text-white mb-2">Full Scorecard</h4>
              <p className="text-gray-400 text-sm">Detailed batting and bowling stats</p>
            </div>
            <span className="text-2xl text-gray-400 group-hover:text-blue-400 transition-colors">→</span>
          </div>
        </a>
        
        <a
          href={`/matches/${matchId}/commentary`}
          className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700 hover:border-blue-600 transition-colors group"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-semibold text-white mb-2">Ball-by-Ball</h4>
              <p className="text-gray-400 text-sm">Live commentary and ball details</p>
            </div>
            <span className="text-2xl text-gray-400 group-hover:text-blue-400 transition-colors">→</span>
          </div>
        </a>
        
        <a
          href={`/series/${match.seriesId}`}
          className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700 hover:border-blue-600 transition-colors group"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-semibold text-white mb-2">Series Details</h4>
              <p className="text-gray-400 text-sm">View all matches in this series</p>
            </div>
            <span className="text-2xl text-gray-400 group-hover:text-blue-400 transition-colors">→</span>
          </div>
        </a>
      </div>

      {/* Share Section */}
      <div className="mt-12 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700">
        <h3 className="text-xl font-bold text-white mb-6">Share This Match</h3>
        <div className="flex flex-wrap gap-4">
          <button className="flex items-center gap-3 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <span>📱</span> Share via WhatsApp
          </button>
          <button className="flex items-center gap-3 px-6 py-3 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition-colors">
            <span>🐦</span> Share on Twitter
          </button>
          <button className="flex items-center gap-3 px-6 py-3 bg-blue-800 text-white rounded-lg hover:bg-blue-900 transition-colors">
            <span>📘</span> Share on Facebook
          </button>
          <button className="flex items-center gap-3 px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors">
            <span>📋</span> Copy Link
          </button>
        </div>
      </div>
    </div>
  );
}