// types/series.ts
export type SeriesStatus = 'Upcoming' | 'Ongoing' | 'Completed' | 'Cancelled';
export type SeriesFormat = 'Test' | 'ODI' | 'T20' | 'Test Series' | 'ODI Series' | 'T20 Series' | 'Multi-Format' | 'League';

export interface Series {
  id: string;
  name: string;
  shortName: string;
  status: SeriesStatus;
  format: SeriesFormat;
  startDate: string;
  endDate: string;
  hostCountry?: string;
  teams: SeriesTeam[];
  matches: number;
  completedMatches: number;
  venues?: string[];
  playerOfSeries?: string;
  topRunScorer?: {
    player: string;
    team: string;
    runs: number;
  };
  topWicketTaker?: {
    player: string;
    team: string;
    wickets: number;
  };
  pointsSystem?: {
    win: number;
    draw: number;
    tie: number;
    noResult: number;
  };
}

export interface SeriesTeam {
  id: string;
  name: string;
  code: string;
  flag?: string;
  captain?: string;
  viceCaptain?: string;
  coach?: string;
  squad?: string[];
}

export interface PointsTableEntry {
  teamId: string;
  teamName: string;
  teamCode: string;
  matches: number;
  wins: number;
  losses: number;
  draws: number;
  ties: number;
  noResult: number;
  points: number;
  netRunRate?: number;
  for: {
    runs: number;
    overs: number;
  };
  against: {
    runs: number;
    overs: number;
  };
  form: ('W' | 'L' | 'D' | 'T' | 'NR')[];
}

export interface SeriesMatch {
  id: string;
  matchNumber?: number;
  seriesId: string;
  seriesName: string;
  title: string;
  status: 'Upcoming' | 'Live' | 'Completed' | 'Abandoned';
  teams: {
    id: string;
    name: string;
    code: string;
    score?: string;
    overs?: string;
  }[];
  venue: string;
  date: string;
  time?: string;
  result?: string;
  manOfTheMatch?: string;
}

export interface SeriesStats {
  totalMatches: number;
  completedMatches: number;
  totalRuns: number;
  totalWickets: number;
  totalFours: number;
  totalSixes: number;
  centuries: number;
  fifties: number;
  fiveWickets: number;
  highestTeamScore: {
    team: string;
    score: string;
    opponent: string;
    date: string;
  };
  lowestTeamScore: {
    team: string;
    score: string;
    opponent: string;
    date: string;
  };
}