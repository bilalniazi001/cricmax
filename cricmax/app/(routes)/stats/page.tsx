'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const FORMATS = ['TEST', 'ODI', 'T20'];
const PLAYER_TYPES = ['Batsman', 'Bowler', 'All-rounder'];

interface TeamRow {
  id: string;
  name: string;
  rank: number;
  matches: number;
  format: string;
  points: number;
  rating: number;
}

interface PlayerRow {
  id: string;
  rank: number;
  team: string;
  player: string;
  type: string;
  format: string;
  rating: number;
  careerBestRating: number | null;
}

export default function StatsPage() {
  const [format, setFormat] = useState('ODI');
  const [playerType, setPlayerType] = useState('Batsman');
  const [teams, setTeams] = useState<TeamRow[]>([]);
  const [players, setPlayers] = useState<PlayerRow[]>([]);
  const [loadingTeams, setLoadingTeams] = useState(true);
  const [loadingPlayers, setLoadingPlayers] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const t = setTimeout(() => { if (!cancelled) setLoadingTeams(true); }, 0);
    fetch(`/api/stats/team-rankings?format=${format}`)
      .then((r) => r.json())
      .then((d) => { if (!cancelled) setTeams(Array.isArray(d) ? d : []); })
      .catch(() => { if (!cancelled) setTeams([]); })
      .finally(() => { if (!cancelled) setLoadingTeams(false); });
    return () => { cancelled = true; clearTimeout(t); };
  }, [format]);

  useEffect(() => {
    let cancelled = false;
    const t = setTimeout(() => { if (!cancelled) setLoadingPlayers(true); }, 0);
    fetch(`/api/stats/player-rankings?format=${format}&type=${encodeURIComponent(playerType)}`)
      .then((r) => r.json())
      .then((d) => { if (!cancelled) setPlayers(Array.isArray(d) ? d : []); })
      .catch(() => { if (!cancelled) setPlayers([]); })
      .finally(() => { if (!cancelled) setLoadingPlayers(false); });
    return () => { cancelled = true; clearTimeout(t); };
  }, [format, playerType]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] via-[#0f0f1a] to-[#1a1a2e]">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Cricket Statistics</h1>
          <p className="text-gray-400 text-lg">
            Team and player rankings across Test, ODI, and T20. Managed from Admin Panel.
          </p>
        </div>

        {/* Format filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          <span className="text-gray-400 self-center mr-2">Format:</span>
          {FORMATS.map((f) => (
            <button
              key={f}
              onClick={() => setFormat(f)}
              className={`px-5 py-2.5 rounded-xl font-medium transition-all ${
                format === f
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-900/30'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Team Rankings – list form */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Team Rankings</h2>
            <Link href="/stats/teams" className="text-blue-400 hover:text-blue-300 text-sm font-medium">
              View All →
            </Link>
          </div>
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
            {loadingTeams ? (
              <div className="p-8 text-center text-gray-400">Loading...</div>
            ) : teams.length === 0 ? (
              <div className="p-8 text-center text-gray-400">
                No team rankings for {format}. Add them in Admin → Stats → Teams.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-700 bg-gray-800/50">
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Rank</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Team</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase">Matches</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase">Points</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase">Rating</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800">
                    {teams.map((row) => (
                      <tr key={row.id} className="hover:bg-gray-800/50">
                        <td className="px-4 py-3 text-white font-semibold">#{row.rank}</td>
                        <td className="px-4 py-3 text-white font-medium">{row.name}</td>
                        <td className="px-4 py-3 text-right text-gray-300">{row.matches}</td>
                        <td className="px-4 py-3 text-right text-gray-300">{row.points}</td>
                        <td className="px-4 py-3 text-right text-blue-400 font-semibold">{row.rating}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* Player Rankings – list form with type filter */}
        <section className="mb-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold text-white">Player Rankings</h2>
            <div className="flex flex-wrap gap-2">
              {PLAYER_TYPES.map((t) => (
                <button
                  key={t}
                  onClick={() => setPlayerType(t)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    playerType === t ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  {t}s
                </button>
              ))}
            </div>
            <Link href="/stats/players" className="text-blue-400 hover:text-blue-300 text-sm font-medium">
              View All →
            </Link>
          </div>
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
            {loadingPlayers ? (
              <div className="p-8 text-center text-gray-400">Loading...</div>
            ) : players.length === 0 ? (
              <div className="p-8 text-center text-gray-400">
                No player rankings for {format} / {playerType}. Add them in Admin → Stats → Players.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-700 bg-gray-800/50">
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Rank</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Player</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Team</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase">Rating</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase">Career Best</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800">
                    {players.map((row) => (
                      <tr key={row.id} className="hover:bg-gray-800/50">
                        <td className="px-4 py-3 text-white font-semibold">#{row.rank}</td>
                        <td className="px-4 py-3 text-white font-medium">{row.player}</td>
                        <td className="px-4 py-3 text-gray-300">{row.team}</td>
                        <td className="px-4 py-3 text-right text-blue-400 font-semibold">{row.rating}</td>
                        <td className="px-4 py-3 text-right text-gray-400">{row.careerBestRating ?? '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* Records */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Records</h2>
            <Link href="/stats/records" className="text-blue-400 hover:text-blue-300 text-sm font-medium">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6 text-center">
              <h3 className="text-lg font-bold text-white mb-2">Most ODI Runs</h3>
              <p className="text-2xl font-bold text-blue-400 mb-1">18,426</p>
              <p className="text-gray-400 text-sm">Sachin Tendulkar (India)</p>
            </div>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6 text-center">
              <h3 className="text-lg font-bold text-white mb-2">Most Test Wickets</h3>
              <p className="text-2xl font-bold text-green-400 mb-1">800</p>
              <p className="text-gray-400 text-sm">Muttiah Muralitharan (Sri Lanka)</p>
            </div>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6 text-center">
              <h3 className="text-lg font-bold text-white mb-2">Highest Team Score</h3>
              <p className="text-2xl font-bold text-yellow-400 mb-1">903/7</p>
              <p className="text-gray-400 text-sm">England vs Australia (1938)</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
