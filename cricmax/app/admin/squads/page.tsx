'use client';

import { useEffect, useState } from 'react';

interface Team {
  id: string;
  name: string;
}

interface Player {
  name: string;
  speciality: 'batsman' | 'bowler' | 'all-rounder';
  age: number;
  picture: string;
}

interface Squad {
  id: string;
  teamId: string;
  matchId: string;
  players: Player[];
  captainId?: string;
}

export default function SquadsAdmin() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [squads, setSquads] = useState<Squad[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedSquad, setSelectedSquad] = useState<Squad | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    teamId: '',
    matchId: '',
    players: Array(15).fill(null).map(() => ({
      name: '',
      speciality: 'batsman' as 'batsman' | 'bowler' | 'all-rounder',
      age: '',
      picture: '',
    })),
  });

  useEffect(() => {
    fetchTeams();
    fetchSquads();
  }, []);

  const fetchTeams = async () => {
    try {
      const res = await fetch('/api/teams');
      const data = await res.json();
      setTeams(data);
    } catch (error) {
      console.error('Failed to fetch teams:', error);
    }
  };

  const fetchSquads = async () => {
    try {
      const res = await fetch('/api/squads');
      if (!res.ok) {
        // API might not exist yet, continue silently
        return;
      }
      const data = await res.json();
      setSquads(data);
    } catch (error) {
      console.error('Failed to fetch squads:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayerChange = (index: number, field: keyof Player, value: any) => {
    const updatedPlayers = [...formData.players];
    updatedPlayers[index] = { ...updatedPlayers[index], [field]: value };
    setFormData({ ...formData, players: updatedPlayers });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!formData.teamId.trim()) {
      setError('Please select a team.');
      return;
    }

    // Count filled players
    const filledPlayers = formData.players.filter((p) => p.name.trim());
    if (filledPlayers.length === 0) {
      setError('Please add at least one player.');
      return;
    }

    // Validate filled players have all required fields
    for (const player of filledPlayers) {
      if (!player.name.trim() || !player.speciality || !player.age || !player.picture.trim()) {
        setError('All filled player fields (name, speciality, age, picture URL) are required.');
        return;
      }
      if (isNaN(Number(player.age)) || Number(player.age) <= 0) {
        setError('Player age must be a valid positive number.');
        return;
      }
    }

    try {
      const res = await fetch('/api/squads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          teamId: formData.teamId,
          matchId: formData.matchId || null,
          players: filledPlayers.map((p) => ({
            name: p.name.trim(),
            speciality: p.speciality,
            age: Number(p.age),
            picture: p.picture.trim(),
          })),
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setFormData({
          teamId: '',
          matchId: '',
          players: Array(15).fill(null).map(() => ({
            name: '',
            speciality: 'batsman',
            age: '',
            picture: '',
          })),
        });
        setShowForm(false);
        setSuccess('Squad created successfully.');
        fetchSquads();
      } else {
        setError(data?.error || 'Failed to create squad');
      }
    } catch (err) {
      console.error('Failed to create squad:', err);
      setError('Failed to create squad');
    }
  };

  if (loading) {
    return <div className="text-white">Loading...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-white">Squads Management</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
        >
          {showForm ? 'Cancel' : 'Create New Squad'}
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-600/20 border border-red-600 text-red-300 rounded-lg">
          {error}
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="mb-6 p-4 bg-green-600/20 border border-green-600 text-green-300 rounded-lg">
          {success}
        </div>
      )}

      {/* Form */}
      {showForm && (
        <div className="bg-[#1a1a2e] border border-gray-700 rounded-lg p-6 mb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Team Selection */}
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-gray-300 mb-2">Select Team *</label>
                <select
                  value={formData.teamId}
                  onChange={(e) => setFormData({ ...formData, teamId: e.target.value })}
                  className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none"
                  required
                >
                  <option value="">-- Choose a Team --</option>
                  {teams.map((team) => (
                    <option key={team.id} value={team.id}>
                      {team.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Players Form (up to 15) */}
            <div className="border-t border-gray-700 pt-6">
              <h2 className="text-xl font-semibold text-white mb-4">Add Players (up to 15)</h2>
              <div className="space-y-4 max-h-[600px] overflow-y-auto">
                {formData.players.map((player, index) => (
                  <div key={index} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                    <h3 className="text-gray-300 font-semibold mb-3">Player {index + 1}</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-gray-300 text-sm mb-1">Name</label>
                        <input
                          type="text"
                          value={player.name}
                          onChange={(e) => handlePlayerChange(index, 'name', e.target.value)}
                          placeholder="e.g., Virat Kohli"
                          className="w-full bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-blue-500 outline-none text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-300 text-sm mb-1">Speciality</label>
                        <select
                          value={player.speciality}
                          onChange={(e) => handlePlayerChange(index, 'speciality', e.target.value as Player['speciality'])}
                          className="w-full bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-blue-500 outline-none text-sm"
                        >
                          <option value="batsman">Batsman</option>
                          <option value="bowler">Bowler</option>
                          <option value="all-rounder">All-rounder</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-gray-300 text-sm mb-1">Age</label>
                        <input
                          type="number"
                          value={player.age}
                          onChange={(e) => handlePlayerChange(index, 'age', e.target.value)}
                          placeholder="e.g., 28"
                          className="w-full bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-blue-500 outline-none text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-300 text-sm mb-1">Picture URL</label>
                        <input
                          type="text"
                          value={player.picture}
                          onChange={(e) => handlePlayerChange(index, 'picture', e.target.value)}
                          placeholder="https://example.com/player.jpg"
                          className="w-full bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-blue-500 outline-none text-sm"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-6 border-t border-gray-700">
              <button
                type="submit"
                className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
              >
                Create Squad
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Squads List */}
      <div className="bg-[#1a1a2e] border border-gray-700 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-800 border-b border-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-gray-300">Team Name</th>
              <th className="px-6 py-3 text-left text-gray-300">Match ID</th>
              <th className="px-6 py-3 text-left text-gray-300">Players Count</th>
              <th className="px-6 py-3 text-center text-gray-300">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {squads.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-4 text-gray-400 text-center">
                  No squads created yet.
                </td>
              </tr>
            ) : (
              squads.map((squad) => {
                const teamName = teams.find(t => t.id === squad.teamId)?.name || 'Unknown Team';
                const playersCount = typeof squad.players === 'string' ? JSON.parse(squad.players).length : squad.players.length;
                return (
                  <tr key={squad.id} className="hover:bg-gray-800 transition">
                    <td className="px-6 py-4 text-white font-medium">{teamName}</td>
                    <td className="px-6 py-4 text-gray-400">{squad.matchId || 'N/A'}</td>
                    <td className="px-6 py-4 text-gray-400">{playersCount}</td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => setSelectedSquad(squad)}
                        className="px-4 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition"
                      >
                        View Squad
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Squad Details Modal */}
      {selectedSquad && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1a1a2e] border border-gray-700 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 flex justify-between items-center p-6 border-b border-gray-700 bg-gray-800">
              <h2 className="text-2xl font-bold text-white">
                {teams.find(t => t.id === selectedSquad.teamId)?.name} - Squad Details
              </h2>
              <button
                onClick={() => setSelectedSquad(null)}
                className="text-gray-400 hover:text-white text-2xl font-bold"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              {typeof selectedSquad.players === 'string' 
                ? JSON.parse(selectedSquad.players).map((player: Player, idx: number) => (
                    <div key={idx} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                      <div className="flex items-center gap-4">
                        {player.picture && (
                          <img 
                            src={player.picture} 
                            alt={player.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                        )}
                        <div className="flex-1">
                          <h3 className="text-white font-semibold">{player.name}</h3>
                          <div className="flex gap-4 text-sm text-gray-400">
                            <span>Age: {player.age}</span>
                            <span className="capitalize">Type: {player.speciality}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                : selectedSquad.players.map((player, idx) => (
                    <div key={idx} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                      <div className="flex items-center gap-4">
                        {player.picture && (
                          <img 
                            src={player.picture} 
                            alt={player.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                        )}
                        <div className="flex-1">
                          <h3 className="text-white font-semibold">{player.name}</h3>
                          <div className="flex gap-4 text-sm text-gray-400">
                            <span>Age: {player.age}</span>
                            <span className="capitalize">Type: {player.speciality}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
              }
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
