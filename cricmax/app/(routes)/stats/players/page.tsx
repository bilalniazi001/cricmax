'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const FORMATS = ['TEST', 'ODI', 'T20'];
const TYPES = ['Batsman', 'Bowler', 'All-rounder'];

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

export default function StatsPlayersPage() {
  const [format, setFormat] = useState('ODI');
  const [playerType, setPlayerType] = useState('Batsman');
  const [players, setPlayers] = useState<PlayerRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const t = setTimeout(() => { if (!cancelled) setLoading(true); }, 0);
    fetch(`/api/stats/player-rankings?format=${format}&type=${encodeURIComponent(playerType)}`)
      .then((r) => r.json())
      .then((d) => { if (!cancelled) setPlayers(Array.isArray(d) ? d : []); })
      .catch(() => { if (!cancelled) setPlayers([]); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; clearTimeout(t); };
  }, [format, playerType]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] to-[#1a1a2e]">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/stats" className="text-gray-400 hover:text-white text-sm mb-4 inline-block">← Back to Stats</Link>
          <h1 className="text-4xl font-bold text-white mb-2">Player Rankings</h1>
          <p className="text-gray-400">Rankings by format and type. Data from Admin → Stats → Players.</p>
        </div>

        <div className="flex flex-wrap gap-4 mb-8">
          <div className="flex gap-2">
            <span className="text-gray-400 self-center">Format:</span>
            {FORMATS.map((f) => (
              <button
                key={f}
                onClick={() => setFormat(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${format === f ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'}`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <span className="text-gray-400 self-center">Type:</span>
            {TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setPlayerType(t)}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${playerType === t ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'}`}
              >
                {t}s
              </button>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-gray-400">Loading...</div>
          ) : players.length === 0 ? (
            <div className="p-8 text-center text-gray-400">No player rankings for {format} / {playerType}.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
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
      </div>
    </div>
  );
}
