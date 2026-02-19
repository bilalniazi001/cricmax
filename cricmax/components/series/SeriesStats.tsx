// app/components/series/SeriesStats.tsx
'use client';

import { type SeriesStats as SeriesStatsType } from '../../../types/series';

interface SeriesStatsProps {
  stats: SeriesStatsType;
  seriesName: string;
}

export default function SeriesStats({ stats, seriesName }: SeriesStatsProps) {
  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="text-3xl font-bold text-white mb-2">{stats.totalMatches}</div>
          <div className="text-gray-400 text-sm">Total Matches</div>
        </div>
        
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="text-3xl font-bold text-blue-400 mb-2">{stats.totalRuns.toLocaleString()}</div>
          <div className="text-gray-400 text-sm">Total Runs</div>
        </div>
        
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="text-3xl font-bold text-red-400 mb-2">{stats.totalWickets}</div>
          <div className="text-gray-400 text-sm">Total Wickets</div>
        </div>
        
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="text-3xl font-bold text-yellow-400 mb-2">{stats.centuries}</div>
          <div className="text-gray-400 text-sm">Centuries</div>
        </div>
      </div>

      {/* Boundaries & Milestones */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="text-2xl font-bold text-blue-400 mb-1">{stats.totalFours}</div>
          <div className="text-gray-400 text-xs">Total Fours</div>
        </div>
        
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="text-2xl font-bold text-green-400 mb-1">{stats.totalSixes}</div>
          <div className="text-gray-400 text-xs">Total Sixes</div>
        </div>
        
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="text-2xl font-bold text-purple-400 mb-1">{stats.fifties}</div>
          <div className="text-gray-400 text-xs">Fifties</div>
        </div>
        
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="text-2xl font-bold text-orange-400 mb-1">{stats.fiveWickets}</div>
          <div className="text-gray-400 text-xs">5-Wicket Hauls</div>
        </div>
      </div>

      {/* Highest & Lowest Team Scores */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-green-900/30 flex items-center justify-center">
            </div>
            <h4 className="text-lg font-semibold text-white">Highest Team Score</h4>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Team</span>
              <span className="text-white font-bold">{stats.highestTeamScore.team}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Score</span>
              <span className="text-2xl font-bold text-green-400">{stats.highestTeamScore.score}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Against</span>
              <span className="text-white">{stats.highestTeamScore.opponent}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Date</span>
              <span className="text-gray-300">{stats.highestTeamScore.date}</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-red-900/30 flex items-center justify-center">
            </div>
            <h4 className="text-lg font-semibold text-white">Lowest Team Score</h4>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Team</span>
              <span className="text-white font-bold">{stats.lowestTeamScore.team}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Score</span>
              <span className="text-2xl font-bold text-red-400">{stats.lowestTeamScore.score}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Against</span>
              <span className="text-white">{stats.lowestTeamScore.opponent}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Date</span>
              <span className="text-gray-300">{stats.lowestTeamScore.date}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700">
        <h4 className="text-lg font-semibold text-white mb-4">Series Summary</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <div className="text-gray-400 text-sm mb-1">Matches Completed</div>
            <div className="text-white font-bold text-xl">
              {stats.completedMatches}/{stats.totalMatches}
            </div>
          </div>
          <div>
            <div className="text-gray-400 text-sm mb-1">Average Runs/Match</div>
            <div className="text-white font-bold text-xl">
              {stats.totalMatches > 0 ? Math.round(stats.totalRuns / stats.totalMatches) : 0}
            </div>
          </div>
          <div>
            <div className="text-gray-400 text-sm mb-1">Average Wickets/Match</div>
            <div className="text-white font-bold text-xl">
              {stats.totalMatches > 0 ? (stats.totalWickets / stats.totalMatches).toFixed(1) : 0}
            </div>
          </div>
          <div>
            <div className="text-gray-400 text-sm mb-1">Boundaries/Match</div>
            <div className="text-white font-bold text-xl">
              {stats.totalMatches > 0 ? 
                Math.round((stats.totalFours + stats.totalSixes) / stats.totalMatches) : 0}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}