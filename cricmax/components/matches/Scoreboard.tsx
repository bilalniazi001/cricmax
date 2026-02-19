// app/components/matches/Scoreboard.tsx
'use client';

import { useState } from 'react';

interface Player {
  id: string;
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
}

interface Bowler {
  id: string;
  name: string;
  overs: number;
  maidens: number;
  runs: number;
  wickets: number;
  economy: number;
  extras: number;
}

interface ScoreboardProps {
  match: {
    id: string;
    currentInnings: number;
    innings: Array<{
      number: number;
      team: string;
      runs: number;
      wickets: number;
      overs: number;
      runRate: number;
      batting: Player[];
      bowling: Bowler[];
      extras: {
        total: number;
        byes: number;
        legbyes: number;
        wides: number;
        noballs: number;
      };
    }>;
  };
}

export default function Scoreboard({ match }: ScoreboardProps) {
  const [activeInnings, setActiveInnings] = useState(match.currentInnings || 1);
  const [activeView, setActiveView] = useState<'batting' | 'bowling'>('batting');

  const currentInnings = match.innings.find(i => i.number === activeInnings);

  if (!currentInnings) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">Scorecard not available yet</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
      {/* Innings Selector */}
      <div className="flex flex-wrap gap-2 p-6 border-b border-gray-800">
        {match.innings.map((inning) => (
          <button
            key={inning.number}
            onClick={() => setActiveInnings(inning.number)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              activeInnings === inning.number
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            Innings {inning.number} • {inning.team} {inning.runs}/{inning.wickets} ({inning.overs})
          </button>
        ))}
      </div>

      {/* View Toggle */}
      <div className="flex border-b border-gray-800">
        <button
          onClick={() => setActiveView('batting')}
          className={`flex-1 py-4 text-center font-medium ${
            activeView === 'batting'
              ? 'text-blue-400 border-b-2 border-blue-500'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Batting
        </button>
        <button
          onClick={() => setActiveView('bowling')}
          className={`flex-1 py-4 text-center font-medium ${
            activeView === 'bowling'
              ? 'text-blue-400 border-b-2 border-blue-500'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Bowling
        </button>
      </div>

      {/* Scorecard Content */}
      <div className="p-6">
        {/* Innings Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="text-gray-400 text-sm mb-1">Total</div>
            <div className="text-2xl font-bold text-white">
              {currentInnings.runs}/{currentInnings.wickets}
            </div>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="text-gray-400 text-sm mb-1">Overs</div>
            <div className="text-2xl font-bold text-white">{currentInnings.overs}</div>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="text-gray-400 text-sm mb-1">Run Rate</div>
            <div className="text-2xl font-bold text-green-400">
              {currentInnings.runRate.toFixed(2)}
            </div>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="text-gray-400 text-sm mb-1">Extras</div>
            <div className="text-2xl font-bold text-yellow-400">
              {currentInnings.extras.total}
            </div>
          </div>
        </div>

        {activeView === 'batting' ? (
          /* Batting Scorecard */
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">Batter</th>
                  <th className="text-right py-3 px-4 text-gray-400 font-medium">R</th>
                  <th className="text-right py-3 px-4 text-gray-400 font-medium">B</th>
                  <th className="text-right py-3 px-4 text-gray-400 font-medium">4s</th>
                  <th className="text-right py-3 px-4 text-gray-400 font-medium">6s</th>
                  <th className="text-right py-3 px-4 text-gray-400 font-medium">SR</th>
                </tr>
              </thead>
              <tbody>
                {currentInnings.batting.map((player, index) => (
                  <tr key={player.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <span className="text-white font-medium">{player.name}</span>
                        {player.isOut && (
                          <span className="text-red-400 text-sm">
                            {player.dismissal} {player.bowler && `b ${player.bowler}`} 
                            {player.fielder && ` c ${player.fielder}`}
                          </span>
                        )}
                        {!player.isOut && player.runs > 0 && (
                          <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        )}
                      </div>
                    </td>
                    <td className="text-right py-3 px-4 text-white font-bold">{player.runs}</td>
                    <td className="text-right py-3 px-4 text-gray-300">{player.balls}</td>
                    <td className="text-right py-3 px-4 text-blue-400">{player.fours}</td>
                    <td className="text-right py-3 px-4 text-green-400">{player.sixes}</td>
                    <td className="text-right py-3 px-4">
                      <span className={player.strikeRate > 100 ? 'text-green-400' : 'text-yellow-400'}>
                        {player.strikeRate.toFixed(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* Bowling Scorecard */
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">Bowler</th>
                  <th className="text-right py-3 px-4 text-gray-400 font-medium">O</th>
                  <th className="text-right py-3 px-4 text-gray-400 font-medium">M</th>
                  <th className="text-right py-3 px-4 text-gray-400 font-medium">R</th>
                  <th className="text-right py-3 px-4 text-gray-400 font-medium">W</th>
                  <th className="text-right py-3 px-4 text-gray-400 font-medium">Econ</th>
                </tr>
              </thead>
              <tbody>
                {currentInnings.bowling.map((bowler) => (
                  <tr key={bowler.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                    <td className="py-3 px-4">
                      <span className="text-white font-medium">{bowler.name}</span>
                    </td>
                    <td className="text-right py-3 px-4 text-white">{bowler.overs}</td>
                    <td className="text-right py-3 px-4 text-gray-300">{bowler.maidens}</td>
                    <td className="text-right py-3 px-4 text-white">{bowler.runs}</td>
                    <td className="text-right py-3 px-4">
                      <span className="text-red-400 font-bold">{bowler.wickets}</span>
                    </td>
                    <td className="text-right py-3 px-4">
                      <span className={bowler.economy < 5 ? 'text-green-400' : bowler.economy < 7 ? 'text-yellow-400' : 'text-red-400'}>
                        {bowler.economy.toFixed(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Extras Breakdown */}
        <div className="mt-8 pt-6 border-t border-gray-800">
          <h4 className="text-lg font-semibold text-white mb-4">Extras</h4>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{currentInnings.extras.total}</div>
              <div className="text-gray-400 text-sm">Total</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-semibold text-gray-300">{currentInnings.extras.byes}</div>
              <div className="text-gray-400 text-sm">Byes</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-semibold text-gray-300">{currentInnings.extras.legbyes}</div>
              <div className="text-gray-400 text-sm">Leg Byes</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-semibold text-gray-300">{currentInnings.extras.wides}</div>
              <div className="text-gray-400 text-sm">Wides</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-semibold text-gray-300">{currentInnings.extras.noballs}</div>
              <div className="text-gray-400 text-sm">No Balls</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}