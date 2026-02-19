'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const FORMATS = ['TEST', 'ODI', 'T20'];

interface TeamRow {
  id: string;
  name: string;
  rank: number;
  matches: number;
  format: string;
  points: number;
  rating: number;
}

export default function StatsTeamsPage() {
  const [format, setFormat] = useState('ODI');
  const [teams, setTeams] = useState<TeamRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const t = setTimeout(() => { if (!cancelled) setLoading(true); }, 0);
    fetch(`/api/stats/team-rankings?format=${format}`)
      .then((r) => r.json())
      .then((d) => { if (!cancelled) setTeams(Array.isArray(d) ? d : []); })
      .catch(() => { if (!cancelled) setTeams([]); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; clearTimeout(t); };
  }, [format]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] to-[#1a1a2e]">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/stats" className="text-gray-400 hover:text-white text-sm mb-4 inline-block">Back to Stats</Link>
          <h1 className="text-4xl font-bold text-white mb-2">Team Rankings</h1>
          <p className="text-gray-400">ICC-style team rankings by format. Data from Admin Stats Teams.</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {FORMATS.map((f) => (
            <button
              key={f}
              onClick={() => setFormat(f)}
              className={`px-5 py-2.5 rounded-xl font-medium transition-all ${format === f ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-gray-400">Loading...</div>
          ) : teams.length === 0 ? (
            <div className="p-8 text-center text-gray-400">No team rankings for this format.</div>
          ) : (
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
          )}
        </div>
      </div>
    </div>
  );
}