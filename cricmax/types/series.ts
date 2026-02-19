// types/series.ts
export type SeriesStatus = 'Ongoing' | 'Upcoming' | 'Completed' | 'Cancelled';

export interface SeriesTeam {
  id: string;
  name: string;
  code: string;
}

export interface Series {
  id: string;
  name: string;
  shortName: string;
  format: string;
  status: SeriesStatus;
  startDate: string;
  endDate: string;
  matches: number;
  completedMatches: number;
  teams: SeriesTeam[];
  topRunScorer?: { player: string; runs: number };
  topWicketTaker?: { player: string; wickets: number };
  playerOfSeries?: string;
}
