// lib/api/matches.ts - COMPLETE FIXED VERSION
import { Match } from '../../types/cricket';

// Mock data with correct types
const mockMatches: Match[] = [
  {
    id: '1',
    title: 'India vs Australia',
    status: 'Live',
    teams: [
      { id: '1', name: 'India', code: 'IND', score: '245/3', overs: '42.1' },
      { id: '2', name: 'Australia', code: 'AUS', score: '278/10', overs: '50' },
    ],
    venue: 'Wankhede Stadium, Mumbai',
    startTime: new Date().toISOString(),
    series: 'World Cup 2023',
    format: 'ODI',
    seriesId: 'world-cup-2023',
    currentScore: {
      runs: 245,
      wickets: 3,
      overs: 42.1,
      runRate: 5.82,
      requiredRunRate: 6.8,
      target: 279,
    },
    result: { 
      winner: 'India', 
      margin: '5 wickets', 
      description: 'India chased down the target',
      type: 'won'
    },
    batsmen: [
      { name: 'Virat Kohli', runs: 85, balls: 65, fours: 7, sixes: 1, strikeRate: 130.76 },
      { name: 'KL Rahul', runs: 45, balls: 30, fours: 4, sixes: 2, strikeRate: 150.00 },
    ],
    bowlers: [
      { name: 'Mitchell Starc', overs: 8, maidens: 1, runs: 45, wickets: 2, economy: 5.62 },
      { name: 'Pat Cummins', overs: 8, maidens: 0, runs: 52, wickets: 1, economy: 6.50 },
    ],
  },
  {
    id: '2',
    title: 'England vs New Zealand',
    status: 'Upcoming',
    teams: [
      { id: '3', name: 'England', code: 'ENG' },
      { id: '4', name: 'New Zealand', code: 'NZ' },
    ],
    venue: 'Lord\'s, London',
    startTime: new Date(Date.now() + 86400000).toISOString(),
    series: 'The Ashes 2023',
    format: 'Test',
    seriesId: 'ashes-2023',
  },
  {
    id: '3',
    title: 'Pakistan vs South Africa',
    status: 'Completed',
    teams: [
      { id: '5', name: 'Pakistan', code: 'PAK', score: '320/8', overs: '50' },
      { id: '6', name: 'South Africa', code: 'SA', score: '315/10', overs: '49.3' },
    ],
    venue: 'Dubai International Stadium',
    startTime: new Date(Date.now() - 172800000).toISOString(),
    series: 'World Cup 2023',
    format: 'ODI',
    seriesId: 'world-cup-2023',
    result: { 
      winner: 'Pakistan', 
      margin: '5 runs', 
      description: 'Close finish',
      type: 'won'
    },
    manOfTheMatch: 'Babar Azam',
    featured: true,
  },
  {
    id: '4',
    title: 'Australia vs England',
    status: 'Completed',
    teams: [
      { id: '2', name: 'Australia', code: 'AUS', score: '180/10', overs: '20' },
      { id: '3', name: 'England', code: 'ENG', score: '184/4', overs: '18.2' },
    ],
    venue: 'Melbourne Cricket Ground',
    startTime: new Date(Date.now() - 86400000).toISOString(),
    series: 'T20 World Cup',
    format: 'T20',
    seriesId: 't20-world-cup',
    result: { 
      winner: 'England', 
      margin: '6 wickets', 
      description: 'Comfortable chase',
      type: 'won'
    },
    manOfTheMatch: 'Jos Buttler',
  },
  {
    id: '5',
    title: 'India vs Pakistan',
    status: 'Upcoming',
    teams: [
      { id: '1', name: 'India', code: 'IND' },
      { id: '5', name: 'Pakistan', code: 'PAK' },
    ],
    venue: 'Narendra Modi Stadium, Ahmedabad',
    startTime: new Date(Date.now() + 259200000).toISOString(),
    series: 'Asia Cup 2023',
    format: 'ODI',
    seriesId: 'asia-cup-2023',
    featured: true,
  },
];

export async function getLiveMatches(): Promise<Match[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  return mockMatches.filter(m => m.status === 'Live');
}

export async function getUpcomingMatches(): Promise<Match[]> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return mockMatches.filter(m => m.status === 'Upcoming');
}

export async function getRecentMatches(): Promise<Match[]> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return mockMatches.filter(m => m.status === 'Completed');
}

export async function getMatchById(id: string): Promise<Match | null> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return mockMatches.find(m => m.id === id) || null;
}