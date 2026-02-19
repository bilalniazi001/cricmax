'use client';

import { useState, useEffect } from 'react';

interface PlayerRankingRow {
  id: string;
  rank: number;
  team: string;
  player: string;
  type: string;
  format: string;
  rating: number;
  careerBestRating: number | null;
}

const FORMATS = ['TEST', 'ODI', 'T20'];
const TYPES = ['Batsman', 'Bowler', 'All-rounder'];

export default function AdminPlayerRankingsPage() {
  const [list, setList] = useState<PlayerRankingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [formatFilter, setFormatFilter] = useState('ODI');
  const [typeFilter, setTypeFilter] = useState('Batsman');
  const [showForm, setShowForm] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [form, setForm] = useState({
    rank: '',
    team: '',
    player: '',
    type: 'Batsman',
    format: 'ODI',
    rating: '',
    careerBestRating: '',
  });

  const fetchList = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/stats/player-rankings?format=${formatFilter}&type=${encodeURIComponent(typeFilter)}`
      );
      const data = await res.json();
      setList(Array.isArray(data) ? data : []);
    } catch (e) {
      setList([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
  }, [formatFilter, typeFilter]);

  const openCreate = () => {
    setEditingId(null);
    setForm({
      rank: '',
      team: '',
      player: '',
      type: typeFilter,
      format: formatFilter,
      rating: '',
      careerBestRating: '',
    });
    setShowForm(true);
  };

  const openEdit = (row: PlayerRankingRow) => {
    setEditingId(row.id);
    setForm({
      rank: String(row.rank),
      team: row.team,
      player: row.player,
      type: row.type,
      format: row.format,
      rating: String(row.rating),
      careerBestRating: row.careerBestRating != null ? String(row.careerBestRating) : '',
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
  };

  const toggleDropdown = (id: string) => {
    setDropdownOpen(dropdownOpen === id ? null : id);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      rank: parseInt(form.rank, 10) || 0,
      team: form.team.trim(),
      player: form.player.trim(),
      type: form.type,
      format: form.format,
      rating: parseFloat(form.rating) || 0,
      careerBestRating: form.careerBestRating ? parseFloat(form.careerBestRating) : null,
    };
    try {
      if (editingId) {
        await fetch(`/api/stats/player-rankings/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch('/api/stats/player-rankings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      closeForm();
      fetchList();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this player ranking?')) return;
    try {
      await fetch(`/api/stats/player-rankings/${id}`, { method: 'DELETE' });
      fetchList();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold text-white mb-2">Player Rankings</h1>
      <p className="text-gray-400 mb-6">Manage player rankings by format and type. Data is shown on the Stats page.</p>

      <div className="flex flex-wrap items-center gap-4 mb-6">
        <span className="text-gray-400">Format:</span>
        {FORMATS.map((f) => (
          <button
            key={f}
            onClick={() => setFormatFilter(f)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              formatFilter === f ? 'bg-blue-600 text-white' : 'bg-[#1a1a2e] text-gray-300 hover:bg-gray-700'
            }`}
          >
            {f}
          </button>
        ))}
        <span className="text-gray-400 ml-4">Type:</span>
        {TYPES.map((t) => (
          <button
            key={t}
            onClick={() => setTypeFilter(t)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              typeFilter === t ? 'bg-blue-600 text-white' : 'bg-[#1a1a2e] text-gray-300 hover:bg-gray-700'
            }`}
          >
            {t}
          </button>
        ))}
        <button
          onClick={openCreate}
          className="ml-auto px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium"
        >
          Create Player Ranking
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="bg-[#1a1a2e] border border-gray-700 rounded-xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-white mb-4">
              {editingId ? 'Edit Player Ranking' : 'Create Player Ranking'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-400 text-sm mb-1">Rank</label>
                <input
                  type="number"
                  min={1}
                  value={form.rank}
                  onChange={(e) => setForm((f) => ({ ...f, rank: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-600"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Team</label>
                <input
                  value={form.team}
                  onChange={(e) => setForm((f) => ({ ...f, team: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-600"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Player</label>
                <input
                  value={form.player}
                  onChange={(e) => setForm((f) => ({ ...f, player: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-600"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Type</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-600"
                >
                  {TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Format</label>
                <select
                  value={form.format}
                  onChange={(e) => setForm((f) => ({ ...f, format: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-600"
                >
                  {FORMATS.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Rating</label>
                <input
                  type="number"
                  step="0.01"
                  min={0}
                  value={form.rating}
                  onChange={(e) => setForm((f) => ({ ...f, rating: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-600"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Career Best Rating</label>
                <input
                  type="number"
                  step="0.01"
                  min={0}
                  value={form.careerBestRating}
                  onChange={(e) => setForm((f) => ({ ...f, careerBestRating: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-600"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
                  {editingId ? 'Update' : 'Create'}
                </button>
                <button type="button" onClick={closeForm} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-[#1a1a2e] border border-gray-700 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-400">Loading...</div>
        ) : list.length === 0 ? (
          <div className="p-8 text-center text-gray-400">
            No player rankings for {formatFilter} / {typeFilter}. Click &quot;Create Player Ranking&quot; to add.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[700px]">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="px-4 py-3 text-gray-400 font-medium">Rank</th>
                  <th className="px-4 py-3 text-gray-400 font-medium">Team</th>
                  <th className="px-4 py-3 text-gray-400 font-medium">Player</th>
                  <th className="px-4 py-3 text-gray-400 font-medium">Type</th>
                  <th className="px-4 py-3 text-gray-400 font-medium">Format</th>
                  <th className="px-4 py-3 text-gray-400 font-medium">Rating</th>
                  <th className="px-4 py-3 text-gray-400 font-medium">Career Best</th>
                  <th className="px-4 py-3 text-gray-400 font-medium w-28">Actions</th>
                </tr>
              </thead>
              <tbody>
                {list.map((row) => (
                  <tr key={row.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                    <td className="px-4 py-3 text-white font-medium">{row.rank}</td>
                    <td className="px-4 py-3 text-gray-300">{row.team}</td>
                    <td className="px-4 py-3 text-white">{row.player}</td>
                    <td className="px-4 py-3 text-gray-300">{row.type}</td>
                    <td className="px-4 py-3 text-gray-300">{row.format}</td>
                    <td className="px-4 py-3 text-gray-300">{row.rating}</td>
                    <td className="px-4 py-3 text-gray-300">{row.careerBestRating ?? '-'}</td>
                    <td className="px-4 py-3 relative">
                      <button onClick={() => toggleDropdown(row.id)} className="text-gray-400 hover:text-white">
                        ⋮
                      </button>
                      {dropdownOpen === row.id && (
                        <div className="absolute right-0 mt-1 w-32 bg-[#1a1a2e] border border-gray-700 rounded-lg shadow-lg z-10">
                          <button onClick={() => { openEdit(row); setDropdownOpen(null); }} className="block w-full text-left px-4 py-2 text-blue-400 hover:bg-gray-700">Edit</button>
                          <button onClick={() => { handleDelete(row.id); setDropdownOpen(null); }} className="block w-full text-left px-4 py-2 text-red-400 hover:bg-gray-700">Delete</button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
