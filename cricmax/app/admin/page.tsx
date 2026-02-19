// app/admin/page.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Stats {
  totalMatches: number;
  liveMatches: number;
  upcomingMatches: number;
  teams: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalMatches: 0,
    liveMatches: 0,
    upcomingMatches: 0,
    teams: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [matchesRes, teamsRes] = await Promise.all([
          fetch('/api/matches'),
          fetch('/api/teams'),
        ]);

        const matches = await matchesRes.json();
        const teams = await teamsRes.json();

        setStats({
          totalMatches: matches.length,
          liveMatches: matches.filter((m: any) => m.status === 'live').length,
          upcomingMatches: matches.filter((m: any) => m.status === 'scheduled').length,
          teams: teams.length,
        });
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold text-white mb-8">Admin Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-[#1a1a2e] border border-gray-700 rounded-lg p-6">
          <h3 className="text-gray-400 text-sm font-medium mb-2">Total Matches</h3>
          <p className="text-3xl font-bold text-white">{stats.totalMatches}</p>
        </div>

        <div className="bg-[#1a1a2e] border border-gray-700 rounded-lg p-6">
          <h3 className="text-gray-400 text-sm font-medium mb-2">Live Matches</h3>
          <p className="text-3xl font-bold text-red-500">{stats.liveMatches}</p>
        </div>

        <div className="bg-[#1a1a2e] border border-gray-700 rounded-lg p-6">
          <h3 className="text-gray-400 text-sm font-medium mb-2">Upcoming Matches</h3>
          <p className="text-3xl font-bold text-blue-500">{stats.upcomingMatches}</p>
        </div>

        <div className="bg-[#1a1a2e] border border-gray-700 rounded-lg p-6">
          <h3 className="text-gray-400 text-sm font-medium mb-2">Teams</h3>
          <p className="text-3xl font-bold text-green-500">{stats.teams}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#1a1a2e] border border-gray-700 rounded-lg p-6">
          <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Link
              href="/admin/matches?action=create"
              className="block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
            >
              Create New Match
            </Link>
            <Link
              href="/admin/teams?action=create"
              className="block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
            >
              Add New Team
            </Link>
          </div>
        </div>

        <div className="bg-[#1a1a2e] border border-gray-700 rounded-lg p-6">
          <h3 className="text-xl font-bold text-white mb-4">Recent Activities</h3>
          <p className="text-gray-400">No recent activities</p>
        </div>
      </div>
    </div>
  );
}
