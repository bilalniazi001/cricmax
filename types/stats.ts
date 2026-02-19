// types/stats.ts
export interface Player {
  id: string;
  name: string;
  team: string;
  teamCode: string;
  role: 'Batsman' | 'Bowler' | 'All-rounder' | 'Wicket-keeper';
  avatar?: string;
  image?: string;
  battingStats: {
    matches: number;
    innings: number;
    runs: number;
    average: number;
    strikeRate: number;
    highestScore: number;
    centuries: number;
    fifties: number;
    fours: number;
    sixes: number;
  };
  bowlingStats: {
    matches: number;
    innings: number;
    wickets: number;
    average: number;
    economy: number;
    strikeRate: number;
    bestBowling: string;
    fiveWickets: number;
  };
  fieldingStats: {
    catches: number;
    stumpings: number;
    runOuts: number;
  };
  overallRating: number;
  ranking: number;
  format: 'Test' | 'ODI' | 'T20';
  isTrending?: boolean;
  trendingChange?: 'up' | 'down' | 'same';
}

export interface Team {
  id: string;
  name: string;
  code: string;
  flag?: string;
  format: 'Test' | 'ODI' | 'T20';
  ranking: number;
  points: number;
  rating: number;
  matches: number;
  wins: number;
  losses: number;
  draws: number;
  lastMatches: string[];
  form: ('W' | 'L' | 'D' | 'T')[];
}

export interface Record {
  id: string;
  category: 'Batting' | 'Bowling' | 'Team' | 'Partnership' | 'Fielding';
  title: string;
  player: string;
  team: string;
  value: string;
  year: number;
  format: 'Test' | 'ODI' | 'T20' | 'All Formats';
  description?: string;
}

export interface StatsFilter {
  format: 'Test' | 'ODI' | 'T20' | 'all';
  team?: string;
  year?: string;
  minMatches?: number;
  role?: 'Batsman' | 'Bowler' | 'All-rounder' | 'Wicket-keeper' | 'all';
}

export interface BattingStats {
  rank: number;
  playerId: string;
  playerName: string;
  team: string;
  matches: number;
  innings: number;
  runs: number;
  average: number;
  strikeRate: number;
  centuries: number;
  fifties: number;
  highest: number;
  fours: number;
  sixes: number;
}

export interface BowlingStats {
  rank: number;
  playerId: string;
  playerName: string;
  team: string;
  matches: number;
  innings: number;
  wickets: number;
  average: number;
  economy: number;
  strikeRate: number;
  bestBowling: string;
  fiveWickets: number;
}

export interface AllRounderStats {
  rank: number;
  playerId: string;
  playerName: string;
  team: string;
  matches: number;
  runs: number;
  battingAvg: number;
  wickets: number;
  bowlingAvg: number;
  rating: number;
}