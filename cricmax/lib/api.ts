// lib/api.ts
const API_BASE = '/api';

export async function getMatches(status?: string) {
  const url = status ? `${API_BASE}/matches?status=${status}` : `${API_BASE}/matches`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch matches');
  return res.json();
}

export async function getMatchById(matchId: string) {
  const res = await fetch(`${API_BASE}/matches/${matchId}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch match');
  return res.json();
}

export async function getTeams() {
  const res = await fetch(`${API_BASE}/teams`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch teams');
  return res.json();
}

export async function getLiveMatches() {
  return getMatches('live');
}

export async function getUpcomingMatches() {
  return getMatches('scheduled');
}

export async function getRecentMatches() {
  return getMatches('completed');
}
