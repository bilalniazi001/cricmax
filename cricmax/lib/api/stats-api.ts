// Stats API: prefers admin-managed rankings (DB), fallback to mock/Cricbuzz
import { Player, Team, Record } from '@/types/stats';
import { prisma } from '@/lib/prisma';

// Fallback from project root (mock data)
import * as fallback from '../../../lib/api/stats-api';

function teamRankingToTeam(row: { id: string; name: string; rank: number; matches: number; format: string; points: number; rating: number }): Team {
  return {
    id: row.id,
    name: row.name,
    code: row.name.slice(0, 3).toUpperCase(),
    format: row.format as Team['format'],
    ranking: row.rank,
    points: row.points,
    rating: row.rating,
    matches: row.matches,
    wins: 0,
    losses: 0,
    draws: 0,
    lastMatches: [],
    form: [],
  };
}

function playerRankingToPlayer(row: { id: string; rank: number; team: string; player: string; type: string; format: string; rating: number }): Player {
  const role = (row.type === 'Bowler' ? 'Bowler' : row.type === 'All-rounder' ? 'All-rounder' : 'Batsman') as Player['role'];
  return {
    id: row.id,
    name: row.player,
    team: row.team,
    teamCode: row.team.slice(0, 3).toUpperCase(),
    role,
    battingStats: {
      matches: 0,
      innings: 0,
      runs: 0,
      average: 0,
      strikeRate: 0,
      highestScore: 0,
      centuries: 0,
      fifties: 0,
      fours: 0,
      sixes: 0,
    },
    bowlingStats: {
      matches: 0,
      innings: 0,
      wickets: 0,
      average: 0,
      economy: 0,
      strikeRate: 0,
      bestBowling: '0/0',
      fiveWickets: 0,
    },
    fieldingStats: { catches: 0, stumpings: 0, runOuts: 0 },
    overallRating: row.rating,
    ranking: row.rank,
    format: row.format as Player['format'],
  };
}

export async function getTopTeams(format: string = 'ODI'): Promise<Team[]> {
  const f = format.toUpperCase();
  if (f !== 'TEST' && f !== 'ODI' && f !== 'T20') return fallback.getTopTeams(format);
  try {
    const rows = await prisma.teamRanking.findMany({
      where: { format: f },
      orderBy: { rank: 'asc' },
    });
    if (rows.length > 0) return rows.map(teamRankingToTeam);
  } catch (e) {
    console.error('DB team rankings fetch failed:', e);
  }
  return fallback.getTopTeams(format);
}

export async function getTopPlayers(format: string = 'ODI', role?: string, limit: number = 10): Promise<Player[]> {
  const f = format.toUpperCase();
  if (f !== 'TEST' && f !== 'ODI' && f !== 'T20') return fallback.getTopPlayers(format, role, limit);
  try {
    const where: { format: string; type?: string } = { format: f };
    if (role && role !== 'all') {
      if (role === 'Batsman') where.type = 'Batsman';
      else if (role === 'Bowler') where.type = 'Bowler';
      else if (role === 'All-rounder') where.type = 'All-rounder';
    }
    const rows = await prisma.playerRanking.findMany({
      where,
      orderBy: { rank: 'asc' },
      take: limit || 50,
    });
    if (rows.length > 0) return rows.map(playerRankingToPlayer);
  } catch (e) {
    console.error('DB player rankings fetch failed:', e);
  }
  return fallback.getTopPlayers(format, role, limit);
}

export async function getRecords(format?: string): Promise<Record[]> {
  return fallback.getRecords(format);
}

export async function getPlayerById(playerId: string): Promise<Player | null> {
  return fallback.getPlayerById(playerId);
}

export async function getTeamById(teamId: string): Promise<Team | null> {
  return fallback.getTeamById(teamId);
}

export async function getBattingLeaders(format: string = 'ODI'): Promise<Player[]> {
  return getTopPlayers(format, 'Batsman', 10);
}

export async function getBowlingLeaders(format: string = 'ODI'): Promise<Player[]> {
  return getTopPlayers(format, 'Bowler', 10);
}

export async function comparePlayers(
  player1Id: string,
  player2Id: string
): Promise<{ player1: Player | null; player2: Player | null; comparison: unknown }> {
  return fallback.comparePlayers(player1Id, player2Id);
}
