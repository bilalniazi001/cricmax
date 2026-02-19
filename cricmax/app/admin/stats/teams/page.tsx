'use client';

import { useState, useEffect } from 'react';

interface TeamRankingRow {
  id: string;
  name: string;
  rank: number;
  matches: number;
  format: string;
  points: number;
  rating: number;
}

const FORMATS = ['TEST', 'ODI', 'T20'];

export default function AdminTeamRankingsPage() {
  const [list, setList] = useState<TeamRankingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [formatFilter, setFormatFilter] = useState('ODI');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    rank: '',
    matches: '',
    format: 'ODI',
    points: '',
    rating: '',
  });

  const fetchList = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/stats/team-rankings?format=${formatFilter}`);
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
  }, [formatFilter]);

  const openCreate = () => {
    setEditingId(null);
    setForm({ name: '', rank: '', matches: '', format: formatFilter, points: '', rating: '' });
    setShowForm(true);
  };

  const openEdit = (row: TeamRankingRow) => {
    setEditingId(row.id);
    setForm({
      name: row.name,
      rank: String(row.rank),
      matches: String(row.matches),
      format: row.format,
      points: String(row.points),
      rating: String(row.rating),
    });
    setShowForm(true);
  };

  const toggleDropdown = (id: string) => {
    setDropdownOpen(dropdownOpen === id ? null : id);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: form.name.trim(),
      rank: parseInt(form.rank, 10) || 0,
      matches: parseInt(form.matches, 10) || 0,
      format: form.format,
      points: parseInt(form.points, 10) || 0,
      rating: parseFloat(form.rating) || 0,
    };
    try {
      if (editingId) {
        await fetch(`/api/stats/team-rankings/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch('/api/stats/team-rankings', {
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
    if (!confirm('Delete this team ranking?')) return;
    try {
      await fetch(`/api/stats/team-rankings/${id}`, { method: 'DELETE' });
      fetchList();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold text-white mb-2">Team Rankings</h1>
      <p className="text-gray-400 mb-6">Manage team rankings. Data is shown on the Stats page.</p>

      <div className="flex flex-wrap items-center gap-4 mb-6">
        <span className="text-gray-400">Format:</span>
        {FORMATS.map((f) => (
          <button
            key={f}
            onClick={() => setFormatFilter(f)}
            className={`px-4 py-2 rounded-lg font-medium transition ${formatFilter === f ? 'bg-blue-600 text-white' : 'bg-[#1a1a2e] text-gray-300 hover:bg-gray-700'}`}
          >
            {f}
          </button>
        ))}
        <button onClick={openCreate} className="ml-auto px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium">
          Create Team Ranking
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="bg-[#1a1a2e] border border-gray-700 rounded-xl p-6 max-w-md w-full">
            <h2 className="text-xl font-bold text-white mb-4">{editingId ? 'Edit' : 'Create'} Team Ranking</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-400 text-sm mb-1">Name</label>
                <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="w-full px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-600" required />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Rank</label>
                <input type="number" min={1} value={form.rank} onChange={(e) => setForm((f) => ({ ...f, rank: e.target.value }))} className="w-full px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-600" required />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Matches</label>
                <input type="number" min={0} value={form.matches} onChange={(e) => setForm((f) => ({ ...f, matches: e.target.value }))} className="w-full px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-600" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Format</label>
                <select value={form.format} onChange={(e) => setForm((f) => ({ ...f, format: e.target.value }))} className="w-full px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-600">
                  {FORMATS.map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Points</label>
                <input type="number" min={0} value={form.points} onChange={(e) => setForm((f) => ({ ...f, points: e.target.value }))} className="w-full px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-600" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Rating</label>
                <input type="number" step="0.01" min={0} value={form.rating} onChange={(e) => setForm((f) => ({ ...f, rating: e.target.value }))} className="w-full px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-600" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">{editingId ? 'Update' : 'Create'}</button>
                <button type="button" onClick={closeForm} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-[#1a1a2e] border border-gray-700 rounded-xl overflow-hidden">
        {loading ? <div className="p-8 text-center text-gray-400">Loading...</div> : list.length === 0 ? (
          <div className="p-8 text-center text-gray-400">No team rankings for {formatFilter}. Click Create Team Ranking to add.</div>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="px-4 py-3 text-gray-400 font-medium">Rank</th>
                <th className="px-4 py-3 text-gray-400 font-medium">Name</th>
                <th className="px-4 py-3 text-gray-400 font-medium">Matches</th>
                <th className="px-4 py-3 text-gray-400 font-medium">Format</th>
                <th className="px-4 py-3 text-gray-400 font-medium">Points</th>
                <th className="px-4 py-3 text-gray-400 font-medium">Rating</th>
                <th className="px-4 py-3 text-gray-400 font-medium w-28">Actions</th>
              </tr>
            </thead>
            <tbody>
              {list.map((row) => (
                <tr key={row.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                  <td className="px-4 py-3 text-white font-medium">{row.rank}</td>
                  <td className="px-4 py-3 text-white">{row.name}</td>
                  <td className="px-4 py-3 text-gray-300">{row.matches}</td>
                  <td className="px-4 py-3 text-gray-300">{row.format}</td>
                  <td className="px-4 py-3 text-gray-300">{row.points}</td>
                  <td className="px-4 py-3 text-gray-300">{row.rating}</td>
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
        )}
      </div>
    </div>
  );
}
