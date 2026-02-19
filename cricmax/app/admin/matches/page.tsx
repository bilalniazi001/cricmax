// app/admin/matches/page.tsx
'use client';

import { useEffect, useState } from 'react';

interface Team {
  id: string;
  name: string;
  shortCode: string;
}

interface Match {
  id: string;
  title: string;
  series: string;
  format: string;
  status: string;
  venue: string;
  homeTeam: Team;
  awayTeam: Team;
  startTime: string;
}

export default function MatchesAdmin() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    series: '',
    format: 'ODI',
    status: 'scheduled',
    venue: '',
    city: '',
    country: '',
    startTime: '',
    homeTeamId: '',
    awayTeamId: '',
  });

  useEffect(() => {
    Promise.all([fetchMatches(), fetchTeams()]).finally(() => setLoading(false));
  }, []);

  const fetchMatches = async () => {
    try {
      const res = await fetch('/api/matches');
      const data = await res.json();
      setMatches(data);
    } catch (error) {
      console.error('Failed to fetch matches:', error);
    }
  };

  const fetchTeams = async () => {
    try {
      const res = await fetch('/api/teams');
      const data = await res.json();
      setTeams(data);
    } catch (error) {
      console.error('Failed to fetch teams:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // basic validation
      if (!formData.homeTeamId || !formData.awayTeamId) {
        alert('Please select both Home and Away teams.');
        return;
      }
      if (formData.homeTeamId === formData.awayTeamId) {
        alert('Home and Away teams must be different.');
        return;
      }
      const res = await fetch('/api/matches', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setFormData({
          title: '',
          series: '',
          format: 'ODI',
          status: 'scheduled',
          venue: '',
          city: '',
          country: '',
          startTime: '',
          homeTeamId: '',
          awayTeamId: '',
        });
        setShowForm(false);
        fetchMatches();
      }
    } catch (error) {
      console.error('Failed to create match:', error);
    }
  };

  if (loading) {
    return <div className="text-white">Loading...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-white">Matches Management</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
        >
          {showForm ? 'Cancel' : 'Create Match'}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-[#1a1a2e] border border-gray-700 rounded-lg p-6 mb-8">
          {teams.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400 mb-4">No teams found. Please add teams first before creating matches.</p>
              <a href="/admin/teams" className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg">Go to Teams</a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 mb-2">Match Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., India vs Pakistan"
                  className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Series</label>
                <input
                  type="text"
                  value={formData.series}
                  onChange={(e) => setFormData({ ...formData, series: e.target.value })}
                  placeholder="e.g., ICC World Cup"
                  className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-300 mb-2">Format</label>
                <select
                  value={formData.format}
                  onChange={(e) => setFormData({ ...formData, format: e.target.value })}
                  className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none"
                >
                  <option>Test</option>
                  <option>ODI</option>
                  <option>T20</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none"
                >
                  <option value="scheduled">Scheduled</option>
                  <option value="live">Live</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Start Time</label>
                <input
                  type="datetime-local"
                  value={formData.startTime}
                  onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-300 mb-2">Venue</label>
                <input
                  type="text"
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                  placeholder="e.g., Old Trafford"
                  className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">City</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="e.g., Manchester"
                  className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Country</label>
                <input
                  type="text"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  placeholder="e.g., England"
                  className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 mb-2">Home Team</label>
                <select
                  value={formData.homeTeamId}
                  onChange={(e) => setFormData({ ...formData, homeTeamId: e.target.value })}
                  className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none"
                  required
                >
                  <option value="">Select Team</option>
                  {teams.map((team) => (
                    <option key={team.id} value={team.id}>
                      {team.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Away Team</label>
                <select
                  value={formData.awayTeamId}
                  onChange={(e) => setFormData({ ...formData, awayTeamId: e.target.value })}
                  className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none"
                  required
                >
                  <option value="">Select Team</option>
                  {teams.map((team) => (
                    <option key={team.id} value={team.id}>
                      {team.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
                >
                  Create Match
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Matches List */}
      <div className="bg-[#1a1a2e] border border-gray-700 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-800 border-b border-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-gray-300">Match</th>
              <th className="px-6 py-3 text-left text-gray-300">Series</th>
              <th className="px-6 py-3 text-left text-gray-300">Format</th>
              <th className="px-6 py-3 text-left text-gray-300">Status</th>
              <th className="px-6 py-3 text-left text-gray-300">Venue</th>
              <th className="px-6 py-3 text-left text-gray-300">Start Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {matches.map((match) => (
              <tr key={match.id} className="hover:bg-gray-800 transition">
                <td className="px-6 py-4 text-white">{match.title}</td>
                <td className="px-6 py-4 text-gray-400">{match.series}</td>
                <td className="px-6 py-4 text-gray-400">{match.format}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      match.status === 'live'
                        ? 'bg-red-500/20 text-red-400'
                        : match.status === 'completed'
                        ? 'bg-gray-500/20 text-gray-400'
                        : 'bg-blue-500/20 text-blue-400'
                    }`}
                  >
                    {match.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-400">{match.venue}</td>
                <td className="px-6 py-4 text-gray-400">
                  {new Date(match.startTime).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
