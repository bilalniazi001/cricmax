// app/components/matches/MatchStats.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface PlayerStats {
  id: string;
  name: string;
  team: string;
  runs: number;
  balls: number;
  strikeRate: number;
  fours: number;
  sixes: number;
  wickets: number;
  runsConceded: number;
  economy: number;
  catches: number;
}

interface MatchStatsProps {
  match: {
    stats: {
      topScorers: PlayerStats[];
      topWicketTakers: PlayerStats[];
      mostFours: PlayerStats[];
      mostSixes: PlayerStats[];
      partnerships: Array<{
        players: [string, string];
        runs: number;
        balls: number;
        team: string;
      }>;
      milestones: Array<{
        type: string;
        player: string;
        value: number;
        over: number;
      }>;
      teamStats: {
        [team: string]: {
          totalRuns: number;
          runRate: number;
          boundaries: number;
          dotBalls: number;
          extras: number;
        };
      };
    };
  };
}

export default function MatchStats({ match }: MatchStatsProps) {
  const [activeTab, setActiveTab] = useState<'batting' | 'bowling' | 'fielding' | 'team'>('batting');

  if (!match.stats) {
    return (
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-8">
        <div className="text-center py-12">
          <p className="text-gray-400">Match statistics will be available after the match starts</p>
        </div>
      </div>
    );
  }

  const { stats } = match;

  return (
    <div className="space-y-8">
      {/* Tabs */}
      <div className="flex flex-wrap gap-3">
        {['batting', 'bowling', 'fielding', 'team'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-6 py-3 rounded-xl font-medium capitalize transition-all ${
              activeTab === tab
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            {tab} Stats
          </button>
        ))}
      </div>

      {/* Batting Stats */}
      {activeTab === 'batting' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Top Scorers */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6">
            <h4 className="text-xl font-bold text-white mb-6">Top Scorers</h4>
            <div className="space-y-4">
              {stats.topScorers.map((player, index) => (
                <div
                  key={player.id}
                  className="flex items-center justify-between p-4 bg-gray-800/50 rounded-xl"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      index === 0 ? 'bg-yellow-900/30 text-yellow-400' :
                      index === 1 ? 'bg-gray-800 text-gray-400' :
                      index === 2 ? 'bg-orange-900/30 text-orange-400' :
                      'bg-gray-800 text-gray-400'
                    }`}>
                      #{index + 1}
                    </div>
                    <div>
                      <div className="text-white font-semibold">{player.name}</div>
                      <div className="text-gray-400 text-sm">{player.team}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-white">{player.runs}</div>
                    <div className="text-gray-400 text-sm">
                      {player.balls} balls • SR: {player.strikeRate.toFixed(1)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Most Boundaries */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6">
              <h4 className="text-xl font-bold text-white mb-6">Most Fours</h4>
              <div className="space-y-3">
                {stats.mostFours.map((player, index) => (
                  <div key={player.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-blue-400 text-lg">4</div>
                      <div>
                        <div className="text-white font-medium">{player.name}</div>
                        <div className="text-gray-400 text-xs">{player.team}</div>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-blue-400">{player.fours}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6">
              <h4 className="text-xl font-bold text-white mb-6">Most Sixes</h4>
              <div className="space-y-3">
                {stats.mostSixes.map((player, index) => (
                  <div key={player.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-green-400 text-lg">6</div>
                      <div>
                        <div className="text-white font-medium">{player.name}</div>
                        <div className="text-gray-400 text-xs">{player.team}</div>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-green-400">{player.sixes}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Partnerships */}
          {stats.partnerships.length > 0 && (
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6">
              <h4 className="text-xl font-bold text-white mb-6">Best Partnerships</h4>
              <div className="space-y-4">
                {stats.partnerships.map((partnership, index) => (
                  <div key={index} className="p-4 bg-gray-800/50 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="text-white font-semibold">
                          {partnership.players[0]} & {partnership.players[1]}
                        </div>
                        <div className="text-gray-400 text-sm">{partnership.team}</div>
                      </div>
                      <div className="text-2xl font-bold text-white">{partnership.runs}</div>
                    </div>
                    <div className="text-gray-400 text-sm">
                      {partnership.balls} balls • Run Rate: {(partnership.runs / partnership.balls * 6).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Bowling Stats */}
      {activeTab === 'bowling' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6">
            <h4 className="text-xl font-bold text-white mb-6">Top Wicket Takers</h4>
            <div className="space-y-4">
              {stats.topWicketTakers.map((bowler, index) => (
                <div
                  key={bowler.id}
                  className="flex items-center justify-between p-4 bg-gray-800/50 rounded-xl"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      index === 0 ? 'bg-red-900/30 text-red-400' :
                      index === 1 ? 'bg-gray-800 text-gray-400' :
                      index === 2 ? 'bg-orange-900/30 text-orange-400' :
                      'bg-gray-800 text-gray-400'
                    }`}>
                      #{index + 1}
                    </div>
                    <div>
                      <div className="text-white font-semibold">{bowler.name}</div>
                      <div className="text-gray-400 text-sm">{bowler.team}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-red-400">{bowler.wickets}</div>
                    <div className="text-gray-400 text-sm">
                      {bowler.runsConceded} runs • ER: {bowler.economy.toFixed(1)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Team Stats */}
      {activeTab === 'team' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {Object.entries(stats.teamStats).map(([team, teamStat]) => (
            <div key={team} className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6">
              <h4 className="text-xl font-bold text-white mb-6">{team} Statistics</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">{teamStat.totalRuns}</div>
                  <div className="text-gray-400 text-sm">Total Runs</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400">{teamStat.runRate.toFixed(2)}</div>
                  <div className="text-gray-400 text-sm">Run Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400">{teamStat.boundaries}</div>
                  <div className="text-gray-400 text-sm">Boundaries</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-400">{teamStat.extras}</div>
                  <div className="text-gray-400 text-sm">Extras</div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {/* Milestones */}
      {stats.milestones.length > 0 && (
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6">
          <h4 className="text-xl font-bold text-white mb-6">Match Milestones</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {stats.milestones.map((milestone, index) => (
              <div key={index} className="bg-gray-800/50 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    milestone.type === 'century' ? 'bg-yellow-900/30 text-yellow-400' :
                    milestone.type === 'fifty' ? 'bg-blue-900/30 text-blue-400' :
                    milestone.type === 'wicket' ? 'bg-red-900/30 text-red-400' :
                    'bg-green-900/30 text-green-400'
                  }`}>
                    {milestone.type === 'century' ? '💯' :
                     milestone.type === 'fifty' ? '50' :
                     milestone.type === 'wicket' ? '🎯' : '🔥'}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{milestone.player}</div>
                    <div className="text-gray-400 text-sm capitalize">{milestone.type}</div>
                  </div>
                </div>
                <div className="text-gray-300">
                  {milestone.value} {milestone.type === 'century' || milestone.type === 'fifty' ? 'runs' : 'wickets'}
                  <span className="text-gray-400 text-sm ml-2">Over {milestone.over}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}