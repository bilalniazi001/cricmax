// Test file to verify TeamCard component
import TeamCard from './components/stats/TeamCard';
import { Team } from '@/types/stats';

// Sample team data for testing
const sampleTeam: Team = {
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
  form: ['W', 'W', 'L', 'W', 'D'] as ('W' | 'L' | 'D' | 'T')[]
};

export default function TestTeamCard() {
  return (
    <div className="p-8 bg-gray-900 min-h-screen">
      <h1 className="text-white text-2xl mb-8">TeamCard Test</h1>
      <div className="max-w-md">
        <TeamCard team={sampleTeam} />
      </div>
    </div>
  );
}