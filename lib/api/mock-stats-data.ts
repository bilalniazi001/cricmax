// lib/api/mock-stats-data.ts
import { Player, Team, Record } from '../../types/stats';

export const mockPlayers: Player[] = [
  {
    id: '1',
    name: 'Virat Kohli',
    team: 'India',
    teamCode: 'IND',
    role: 'Batsman',
    avatar: '🇮🇳',
    battingStats: {
      matches: 254,
      innings: 248,
      runs: 12809,
      average: 59.07,
      strikeRate: 93.17,
      highestScore: 183,
      centuries: 43,
      fifties: 64,
      fours: 1179,
      sixes: 124
    },
    bowlingStats: {
      matches: 254,
      innings: 45,
      wickets: 4,
      average: 166.50,
      economy: 5.67,
      strikeRate: 175.5,
      bestBowling: '1/13',
      fiveWickets: 0
    },
    fieldingStats: {
      catches: 105,
      stumpings: 0,
      runOuts: 8
    },
    overallRating: 95,
    ranking: 1,
    format: 'ODI',
    isTrending: true,
    trendingChange: 'up'
  },
  {
    id: '2',
    name: 'Jasprit Bumrah',
    team: 'India',
    teamCode: 'IND',
    role: 'Bowler',
    avatar: '🇮🇳',
    battingStats: {
      matches: 121,
      innings: 32,
      runs: 63,
      average: 7.87,
      strikeRate: 47.37,
      highestScore: 16,
      centuries: 0,
      fifties: 0,
      fours: 4,
      sixes: 0
    },
    bowlingStats: {
      matches: 121,
      innings: 120,
      wickets: 145,
      average: 24.65,
      economy: 4.64,
      strikeRate: 31.9,
      bestBowling: '5/27',
      fiveWickets: 1
    },
    fieldingStats: {
      catches: 25,
      stumpings: 0,
      runOuts: 2
    },
    overallRating: 92,
    ranking: 2,
    format: 'ODI',
    isTrending: false,
    trendingChange: 'same'
  },
  {
    id: '3',
    name: 'Steve Smith',
    team: 'Australia',
    teamCode: 'AUS',
    role: 'Batsman',
    avatar: '🇦🇺',
    battingStats: {
      matches: 132,
      innings: 127,
      runs: 5515,
      average: 42.50,
      strikeRate: 87.85,
      highestScore: 164,
      centuries: 12,
      fifties: 32,
      fours: 467,
      sixes: 54
    },
    bowlingStats: {
      matches: 132,
      innings: 23,
      wickets: 17,
      average: 56.29,
      economy: 5.23,
      strikeRate: 64.7,
      bestBowling: '3/35',
      fiveWickets: 0
    },
    fieldingStats: {
      catches: 49,
      stumpings: 0,
      runOuts: 3
    },
    overallRating: 88,
    ranking: 3,
    format: 'ODI',
    isTrending: false,
    trendingChange: 'down'
  }
];

export const mockTeams: Team[] = [
  {
    id: '1',
    name: 'India',
    code: 'IND',
    flag: '🇮🇳',
    format: 'ODI',
    ranking: 1,
    points: 2800,
    rating: 118,
    matches: 50,
    wins: 35,
    losses: 12,
    draws: 3,
    lastMatches: ['W', 'W', 'L', 'W', 'D'],
    form: ['W', 'W', 'L', 'W', 'D']
  },
  {
    id: '2',
    name: 'Australia',
    code: 'AUS',
    flag: '🇦🇺',
    format: 'ODI',
    ranking: 2,
    points: 2700,
    rating: 115,
    matches: 48,
    wins: 32,
    losses: 14,
    draws: 2,
    lastMatches: ['W', 'L', 'W', 'W', 'W'],
    form: ['W', 'L', 'W', 'W', 'W']
  },
  {
    id: '3',
    name: 'England',
    code: 'ENG',
    flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    format: 'ODI',
    ranking: 3,
    points: 2600,
    rating: 112,
    matches: 46,
    wins: 28,
    losses: 16,
    draws: 2,
    lastMatches: ['L', 'W', 'W', 'L', 'W'],
    form: ['L', 'W', 'W', 'L', 'W']
  },
  {
    id: '4',
    name: 'South Africa',
    code: 'SA',
    flag: '🇿🇦',
    format: 'ODI',
    ranking: 4,
    points: 2500,
    rating: 110,
    matches: 44,
    wins: 26,
    losses: 15,
    draws: 3,
    lastMatches: ['W', 'W', 'L', 'W', 'L'],
    form: ['W', 'W', 'L', 'W', 'L']
  }
];

export const mockRecords: Record[] = [
  {
    id: '1',
    category: 'Batting',
    title: 'Most Runs in ODI',
    player: 'Sachin Tendulkar',
    team: 'India',
    value: '18426',
    year: 2012,
    format: 'ODI',
    description: 'Sachin Tendulkar holds the record for most runs in ODI cricket'
  },
  {
    id: '2',
    category: 'Bowling',
    title: 'Most Wickets in Test',
    player: 'Muttiah Muralitharan',
    team: 'Sri Lanka',
    value: '800',
    year: 2010,
    format: 'Test',
    description: 'Muralitharan has the most wickets in Test cricket history'
  },
  {
    id: '3',
    category: 'Team',
    title: 'Highest Team Score',
    player: 'England',
    team: 'England',
    value: '903/7',
    year: 1938,
    format: 'Test',
    description: 'England scored 903/7 against Australia in 1938'
  }
];