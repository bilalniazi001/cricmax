// app/components/stats/TeamCard.tsx
'use client';

import Link from 'next/link';
import { Team } from '../../../types/stats';

interface TeamCardProps {
  team: Team;
}

export default function TeamCard({ team }: TeamCardProps) {

  const getFormColor = (result: string) => {
    switch (result) {
      case 'W': return 'bg-green-500';
      case 'L': return 'bg-red-500';
      case 'D': return 'bg-gray-500';
      case 'T': return 'bg-yellow-500';
      default: return 'bg-gray-600';
    }
  };

  const winPercentage = team.matches > 0 ? ((team.wins / team.matches) * 100).toFixed(1) : '0.0';

  return (
    <Link
      href={`/stats/teams/${team.id}`}
      className="group block bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 hover:border-blue-600 transition-all duration-300 hover:scale-[1.02] overflow-hidden"
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center border-2 border-gray-600">
              <span className="text-white text-xl font-bold">{team.code}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                {team.name}
              </h3>
              <span className="text-gray-400 text-sm">Rank #{team.ranking}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-400">{team.rating}</div>
            <div className="text-gray-500 text-xs">Rating</div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center">
            <div className="text-xl font-bold text-white">{team.matches}</div>
            <div className="text-gray-400 text-xs">Matches</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-green-400">{team.wins}</div>
            <div className="text-gray-400 text-xs">Won</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-red-400">{team.losses}</div>
            <div className="text-gray-400 text-xs">Lost</div>
          </div>
        </div>

        {/* Points & Win % */}
        <div className="flex justify-between items-center mb-4">
          <div>
            <div className="text-gray-400 text-xs">Points</div>
            <div className="text-white font-bold">{team.points}</div>
          </div>
          <div className="text-right">
            <div className="text-gray-400 text-xs">Win %</div>
            <div className="text-white font-bold">{winPercentage}%</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden mb-4">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
            style={{ width: `${winPercentage}%` }}
          ></div>
        </div>

        {/* Recent Form */}
        <div className="pt-4 border-t border-gray-800">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-xs">Recent Form</span>
            <div className="flex gap-1">
              {team.form?.slice(0, 5).map((result, index) => (
                <div
                  key={index}
                  className={`w-6 h-6 ${getFormColor(result)} rounded-full flex items-center justify-center text-white text-xs font-bold`}
                >
                  {result}
                </div>
              )) || []}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}