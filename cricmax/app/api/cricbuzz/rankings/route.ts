// Rankings API: returns admin-managed team & player rankings (from DB).
// Data is managed in Admin Panel > Stats > Teams / Players.
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const FORMATS = [
  { key: 'TEST', label: 'Test' },
  { key: 'ODI', label: 'ODI' },
  { key: 'T20', label: 'T20' },
];

interface TeamRankingRow {
  id: string;
  name: string;
  rank: number;
  matches: number;
  format: string;
  points: number;
  rating: number;
}

interface PlayerRankingRow {
  id: string;
  format: string;
  type: string;
  rank: number;
  team: string;
  player: string;
  rating: number;
  careerBestRating: number | null;
}

export async function GET() {
  try {
    const [teamRankings, playerRankings] = await Promise.all([
      prisma.teamRanking.findMany({ orderBy: [{ format: 'asc' }, { rank: 'asc' }] }),
      prisma.playerRanking.findMany({ orderBy: [{ format: 'asc' }, { rank: 'asc' }] }),
    ]);

    const results = FORMATS.map((f) => {
      const teams = (teamRankings as TeamRankingRow[])
        .filter((t: TeamRankingRow) => t.format === f.key)
        .map((t: TeamRankingRow) => ({
          id: t.id,
          name: t.name,
          rank: t.rank,
          matches: t.matches,
          format: t.format,
          points: t.points,
          rating: t.rating,
        }));

      const players = (playerRankings as PlayerRankingRow[]).filter((p: PlayerRankingRow) => p.format === f.key);
      const mapP = (p: PlayerRankingRow) => ({ id: p.id, rank: p.rank, team: p.team, player: p.player, type: p.type, format: p.format, rating: p.rating, careerBestRating: p.careerBestRating });
      const batsmen = players.filter((p: PlayerRankingRow) => p.type === 'Batsman').map(mapP);
      const bowlers = players.filter((p: PlayerRankingRow) => p.type === 'Bowler').map(mapP);
      const allRounders = players.filter((p: PlayerRankingRow) => p.type === 'All-rounder').map(mapP);

      return {
        format: f.label,
        teams,
        batsmen,
        bowlers,
        allRounders,
      };
    });

    return NextResponse.json({ rankings: results });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to fetch rankings';
    console.error('Rankings API error:', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
