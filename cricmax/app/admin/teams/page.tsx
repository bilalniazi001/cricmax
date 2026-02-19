// app/admin/teams/page.tsx
'use client';

import { useEffect, useState } from 'react';

interface Team {
  id: string;
  name: string;
  shortCode: string;
  country: string;
  logo?: string;
  iccRanking?: number;
  records?: string;
  yearlySchedule?: string;
  previousMatches?: string;
  createdAt?: string;
}

export default function TeamsAdmin() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    shortCode: '',
    country: '',
    logo: '',
    iccRanking: '',
    records: '',
    yearlySchedule: '',
    previousMatches: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      const res = await fetch('/api/teams');
      const data = await res.json();
      setTeams(data);
    } catch (error) {
      console.error('Failed to fetch teams:', error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      shortCode: '',
      country: '',
      logo: '',
      iccRanking: '',
      records: '',
      yearlySchedule: '',
      previousMatches: '',
    });
    setEditingTeam(null);
    setShowForm(false);
    setError(null);
  };

  const handleEdit = (team: Team) => {
    setEditingTeam(team);
    setFormData({
      name: team.name,
      shortCode: team.shortCode,
      country: team.country,
      logo: team.logo || '',
      iccRanking: team.iccRanking?.toString() || '',
      records: team.records || '',
      yearlySchedule: team.yearlySchedule || '',
      previousMatches: team.previousMatches || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (teamId: string) => {
    if (!confirm('Are you sure you want to delete this team?')) return;

    try {
      const res = await fetch(`/api/teams/${teamId}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setSuccess('Team deleted successfully.');
        fetchTeams();
      } else {
        setError('Failed to delete team');
      }
    } catch (err) {
      console.error('Failed to delete team:', err);
      setError('Failed to delete team');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!formData.name.trim() || !formData.shortCode.trim() || !formData.country.trim()) {
      setError('Name, Short Code and Country are required.');
      return;
    }

    try {
      const url = editingTeam ? `/api/teams/${editingTeam.id}` : '/api/teams';
      const method = editingTeam ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          shortCode: formData.shortCode.trim(),
          country: formData.country.trim(),
          logo: formData.logo?.trim() || null,
          iccRanking: formData.iccRanking ? parseInt(formData.iccRanking) : null,
          records: formData.records?.trim() || null,
          yearlySchedule: formData.yearlySchedule?.trim() || null,
          previousMatches: formData.previousMatches?.trim() || null,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setSuccess(editingTeam ? 'Team updated successfully.' : 'Team created successfully.');
        resetForm();
        fetchTeams();
      } else {
        setError(data?.error || 'Failed to save team');
      }
    } catch (err) {
      console.error('Failed to save team:', err);
      setError('Failed to save team');
    }
  };

  if (loading) {
    return <div className="text-white">Loading...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-white">Teams Management</h1>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
        >
          {showForm ? 'Cancel' : 'Add New Team'}
        </button>
      </div>

      {/* Error/Success Messages */}
      {error && (
        <div className="mb-6 p-4 bg-red-600/20 border border-red-600 text-red-300 rounded-lg">
          {error}
        </div>
      )}
      {success && (
        <div className="mb-6 p-4 bg-green-600/20 border border-green-600 text-green-300 rounded-lg">
          {success}
        </div>
      )}

      {/* Form */}
      {showForm && (
        <div className="bg-[#1a1a2e] border border-gray-700 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">
            {editingTeam ? 'Edit Team' : 'Add New Team'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 mb-2">Team Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., India"
                  className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Short Code *</label>
                <input
                  type="text"
                  value={formData.shortCode}
                  onChange={(e) => setFormData({ ...formData, shortCode: e.target.value })}
                  placeholder="e.g., IND"
                  className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 mb-2">Country *</label>
                <input
                  type="text"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  placeholder="e.g., India"
                  className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Logo URL</label>
                <input
                  type="text"
                  value={formData.logo}
                  onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
                  placeholder="https://example.com/logo.png"
                  className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 mb-2">ICC Ranking</label>
                <input
                  type="number"
                  value={formData.iccRanking}
                  onChange={(e) => setFormData({ ...formData, iccRanking: e.target.value })}
                  placeholder="e.g., 1"
                  className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Records (JSON)</label>
              <textarea
                value={formData.records}
                onChange={(e) => setFormData({ ...formData, records: e.target.value })}
                placeholder='e.g., {"wins": 120, "losses": 30, "ties": 5}'
                className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none h-20"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Yearly Schedule (JSON)</label>
              <textarea
                value={formData.yearlySchedule}
                onChange={(e) => setFormData({ ...formData, yearlySchedule: e.target.value })}
                placeholder='e.g., [{"year":2026, "matches": [{"opponent":"Australia","date":"2026-03-10"}]}]'
                className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none h-20"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Previous Matches (JSON)</label>
              <textarea
                value={formData.previousMatches}
                onChange={(e) => setFormData({ ...formData, previousMatches: e.target.value })}
                placeholder='e.g., [{"opponent":"Pakistan","result":"won","score":"250/6"}]'
                className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none h-20"
              />
            </div>

            <div className="flex gap-3 pt-6 border-t border-gray-700">
              <button
                type="submit"
                className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
              >
                {editingTeam ? 'Update Team' : 'Create Team'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Teams Table */}
      <div className="bg-[#1a1a2e] border border-gray-700 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-800 border-b border-gray-700 sticky top-0">
              <tr>
                <th className="px-4 py-3 text-left text-gray-300 text-sm">Name</th>
                <th className="px-4 py-3 text-left text-gray-300 text-sm">Code</th>
                <th className="px-4 py-3 text-left text-gray-300 text-sm">Country</th>
                <th className="px-4 py-3 text-left text-gray-300 text-sm">ICC Ranking</th>
                <th className="px-4 py-3 text-left text-gray-300 text-sm">Records</th>
                <th className="px-4 py-3 text-left text-gray-300 text-sm">Schedule</th>
                <th className="px-4 py-3 text-left text-gray-300 text-sm">Previous Matches</th>
                <th className="px-4 py-3 text-center text-gray-300 text-sm">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {teams.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-4 text-gray-400 text-center">
                    No teams created yet.
                  </td>
                </tr>
              ) : (
                teams.map((team) => (
                  <tr key={team.id} className="hover:bg-gray-800 transition">
                    <td className="px-4 py-4 text-white text-sm font-medium">{team.name}</td>
                    <td className="px-4 py-4 text-gray-400 text-sm">{team.shortCode}</td>
                    <td className="px-4 py-4 text-gray-400 text-sm">{team.country}</td>
                    <td className="px-4 py-4 text-gray-400 text-sm">
                      {team.iccRanking ? `#${team.iccRanking}` : 'N/A'}
                    </td>
                    <td className="px-4 py-4 text-gray-400 text-sm">
                      <div className="max-w-xs truncate" title={team.records || 'N/A'}>
                        {team.records ? (() => {
                          try {
                            const parsed = JSON.parse(team.records);
                            return JSON.stringify(parsed).substring(0, 50) + '...';
                          } catch {
                            return team.records.substring(0, 50) + (team.records.length > 50 ? '...' : '');
                          }
                        })() : 'N/A'}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-gray-400 text-sm">
                      <div className="max-w-xs truncate" title={team.yearlySchedule || 'N/A'}>
                        {team.yearlySchedule ? 'Scheduled' : 'N/A'}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-gray-400 text-sm">
                      {team.previousMatches ? 'Available' : 'N/A'}
                    </td>
                    <td className="px-4 py-4 text-center">
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => handleEdit(team)}
                          className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(team.id)}
                          className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-xs rounded transition"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
