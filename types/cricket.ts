// types/cricket.ts
export interface Team {
  id: string;
  name: string;
  code: string;
  logo?: string;
  score?: string;
  overs?: string;
}

// Simple format type - lowercase allowed
export type CricketFormat = 'Test' | 'ODI' | 'T20' | 'test' | 'odi' | 't20';

// Simple result type - sirf string ya object
export type MatchResult = string | {
  winner: string;
  margin: string;
  description: string;
  type?: 'won' | 'tied' | 'draw' | 'abandoned';
};

export interface Match {
  id: string;
  title: string;
  status: 'Live' | 'Upcoming' | 'Completed' | 'Abandoned';
  teams: Team[];
  venue: string;
  startTime: string;
  series: string;
  format: CricketFormat;
  seriesId: string;
  toss?: string;
  result?: MatchResult;
  manOfTheMatch?: string;
  points?: string;
  umpires?: string[];
  tvUmpire?: string;
  referee?: string;
  featured?: boolean;
  currentScore?: {
    runs: number;
    wickets: number;
    overs: number;
    runRate: number;
    requiredRunRate?: number;
    target?: number;
  };
  commentary?: Array<{
    text: string;
    timestamp: string;
    over: number;
    ball: number;
  }>;
  batsmen?: Array<{
    name: string;
    runs: number;
    balls: number;
    fours: number;
    sixes: number;
    strikeRate: number;
  }>;
  bowlers?: Array<{
    name: string;
    overs: number;
    maidens: number;
    runs: number;
    wickets: number;
    economy: number;
  }>;
}

// Baaki types
export interface Player {
  id: string;
  name: string;
  role: 'Batsman' | 'Bowler' | 'All-rounder' | 'Wicket-keeper';
  battingStyle?: string;
  bowlingStyle?: string;
  matches: number;
  runs: number;
  wickets: number;
  isCaptain?: boolean;
  isViceCaptain?: boolean;
  isPlaying?: boolean;
}

export interface Innings {
  id: string;
  number: number;
  team: string;
  runs: number;
  wickets: number;
  overs: number;
  runRate: number;
  batting: Array<{
    name: string;
    runs: number;
    balls: number;
    fours: number;
    sixes: number;
    strikeRate: number;
    isOut: boolean;
    dismissal?: string;
    bowler?: string;
    fielder?: string;
    isBatting?: boolean;
  }>;
  bowling: Array<{
    name: string;
    overs: number;
    maidens: number;
    runs: number;
    wickets: number;
    economy: number;
    extras: number;
    dots: number;
  }>;
  extras: {
    total: number;
    byes: number;
    legbyes: number;
    wides: number;
    noballs: number;
  };
  fallOfWickets?: Array<{
    wicket: number;
    runs: number;
    overs: number;
    batsman: string;
    partnership: number;
  }>;
  partnerships?: Array<{
    players: [string, string];
    runs: number;
    balls: number;
    runRate: number;
  }>;
}

export interface Commentary {
  id: string;
  over: number;
  ball: number;
  text: string;
  event: 'NORMAL' | 'WICKET' | 'FOUR' | 'SIX' | 'MILESTONE';
  runs: number;
  batsman: string;
  bowler: string;
  timestamp: string;
}