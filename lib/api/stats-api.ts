// lib/api/stats-api.ts
import { Player, Team, Record, StatsFilter } from '../../types/stats';
import { mockPlayers, mockTeams, mockRecords } from './mock-stats-data';

// Get top players
export async function getTopPlayers(
  format: string = 'ODI',
  role?: string,
  limit: number = 10
): Promise<Player[]> {
  try {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    let filtered = mockPlayers.filter(p => p.format === format);
    
    if (role && role !== 'all') {
      filtered = filtered.filter(p => p.role === role);
    }
    
    return filtered.slice(0, limit);
  } catch (error) {
    console.error('Error fetching top players:', error);
    return [];
  }
}

// Get player by ID
export async function getPlayerById(playerId: string): Promise<Player | null> {
  try {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockPlayers.find(p => p.id === playerId) || null;
  } catch (error) {
    console.error(`Error fetching player ${playerId}:`, error);
    return null;
  }
}

// Get top teams
export async function getTopTeams(format: string = 'ODI'): Promise<Team[]> {
  try {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockTeams.filter(t => t.format === format);
  } catch (error) {
    console.error('Error fetching top teams:', error);
    return [];
  }
}

// Get team by ID
export async function getTeamById(teamId: string): Promise<Team | null> {
  try {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockTeams.find(t => t.id === teamId) || null;
  } catch (error) {
    console.error(`Error fetching team ${teamId}:`, error);
    return null;
  }
}

// Get records
export async function getRecords(format?: string): Promise<Record[]> {
  try {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (format) {
      return mockRecords.filter(r => r.format === format || r.format === 'All Formats');
    }
    
    return mockRecords;
  } catch (error) {
    console.error('Error fetching records:', error);
    return [];
  }
}

// Get batting leaders
export async function getBattingLeaders(format: string = 'ODI'): Promise<Player[]> {
  try {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockPlayers
      .filter(p => p.format === format)
      .sort((a, b) => b.battingStats.runs - a.battingStats.runs)
      .slice(0, 10);
  } catch (error) {
    console.error('Error fetching batting leaders:', error);
    return [];
  }
}

// Get bowling leaders
export async function getBowlingLeaders(format: string = 'ODI'): Promise<Player[]> {
  try {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockPlayers
      .filter(p => p.format === format)
      .sort((a, b) => b.bowlingStats.wickets - a.bowlingStats.wickets)
      .slice(0, 10);
  } catch (error) {
    console.error('Error fetching bowling leaders:', error);
    return [];
  }
}


// Get player comparison
export async function comparePlayers(player1Id: string, player2Id: string): Promise<{
  player1: Player | null;
  player2: Player | null;
  comparison: any;
}> {
  try {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const player1 = mockPlayers.find(p => p.id === player1Id) || null;
    const player2 = mockPlayers.find(p => p.id === player2Id) || null;
    
    const comparison = {
      batting: {
        runs: (player1?.battingStats.runs || 0) - (player2?.battingStats.runs || 0),
        average: (player1?.battingStats.average || 0) - (player2?.battingStats.average || 0),
        centuries: (player1?.battingStats.centuries || 0) - (player2?.battingStats.centuries || 0),
      },
      bowling: {
        wickets: (player1?.bowlingStats.wickets || 0) - (player2?.bowlingStats.wickets || 0),
        average: (player1?.bowlingStats.average || 0) - (player2?.bowlingStats.average || 0),
      },
    };
    
    return { player1, player2, comparison };
  } catch (error) {
    console.error('Error comparing players:', error);
    return { player1: null, player2: null, comparison: {} };
  }
}