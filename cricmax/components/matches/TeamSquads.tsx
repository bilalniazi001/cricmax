// app/components/matches/TeamSquads.tsx
'use client';

import { useState } from 'react';

interface Player {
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

interface Team {
  id: string;
  name: string;
  players: Player[];
}

interface TeamSquadsProps {
  match: {
    teams: Team[];
  };
}

export default function TeamSquads({ match }: TeamSquadsProps) {
  const [activeTeam, setActiveTeam] = useState(0);
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);

  const currentTeam = match.teams[activeTeam];
  const otherTeam = match.teams[activeTeam === 0 ? 1 : 0];

  const playingPlayers = currentTeam?.players.filter(p => p.isPlaying) || [];
  const benchPlayers = currentTeam?.players.filter(p => !p.isPlaying) || [];

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Batsman': return 'text-red-400 bg-red-900/20';
      case 'Bowler': return 'text-blue-400 bg-blue-900/20';
      case 'All-rounder': return 'text-green-400 bg-green-900/20';
      case 'Wicket-keeper': return 'text-yellow-400 bg-yellow-900/20';
      default: return 'text-gray-400 bg-gray-900/20';
    }
  };

  return (
    <div className="space-y-8">
      {/* Team Selector */}
      <div className="flex flex-wrap gap-4">
        {match.teams.map((team, index) => (
          <button
            key={team.id}
            onClick={() => setActiveTeam(index)}
            className={`px-6 py-3 rounded-xl font-medium transition-all ${
              activeTeam === index
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            {team.name}
            {team.players.filter(p => p.isCaptain).length > 0 && (
              <span className="ml-2 text-yellow-400">©</span>
            )}
          </button>
        ))}
      </div>

      {currentTeam && (
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6">
          {/* Team Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-bold text-white">{currentTeam.name}</h3>
              <p className="text-gray-400">
                {playingPlayers.length} Playing Players • {benchPlayers.length} On Bench
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400">Captain</div>
              <div className="text-yellow-400 font-semibold">
                {currentTeam.players.find(p => p.isCaptain)?.name || 'TBA'}
              </div>
            </div>
          </div>

          {/* Playing XI */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              Playing XI
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {playingPlayers.map((player) => (
                <div
                  key={player.id}
                  onClick={() => setSelectedPlayer(selectedPlayer === player.id ? null : player.id)}
                  className={`bg-gray-800/50 rounded-xl p-4 border cursor-pointer transition-all hover:border-gray-600 ${
                    selectedPlayer === player.id ? 'border-blue-500' : 'border-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="text-white font-semibold flex items-center gap-2">
                        {player.name}
                        {player.isCaptain && (
                          <span className="text-xs px-2 py-0.5 bg-yellow-900/30 text-yellow-400 rounded">
                            Captain
                          </span>
                        )}
                        {player.isViceCaptain && (
                          <span className="text-xs px-2 py-0.5 bg-blue-900/30 text-blue-400 rounded">
                            Vice-captain
                          </span>
                        )}
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${getRoleColor(player.role)}`}>
                        {player.role}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-bold">
                        {player.runs > 0 ? player.runs : '-'}/
                        {player.wickets > 0 ? player.wickets : '-'}
                      </div>
                      <div className="text-gray-400 text-xs">
                        {player.matches} matches
                      </div>
                    </div>
                  </div>
                  
                  {/* Expanded Player Stats */}
                  {selectedPlayer === player.id && (
                    <div className="mt-3 pt-3 border-t border-gray-700">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        {player.battingStyle && (
                          <div>
                            <div className="text-gray-400">Batting</div>
                            <div className="text-white">{player.battingStyle}</div>
                          </div>
                        )}
                        {player.bowlingStyle && (
                          <div>
                            <div className="text-gray-400">Bowling</div>
                            <div className="text-white">{player.bowlingStyle}</div>
                          </div>
                        )}
                        <div>
                          <div className="text-gray-400">Runs</div>
                          <div className="text-white font-medium">{player.runs}</div>
                        </div>
                        <div>
                          <div className="text-gray-400">Wickets</div>
                          <div className="text-white font-medium">{player.wickets}</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Bench Players */}
          {benchPlayers.length > 0 && (
            <div>
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                Bench Players
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {benchPlayers.map((player) => (
                  <div
                    key={player.id}
                    className="bg-gray-800/30 rounded-lg p-3 border border-gray-700"
                  >
                    <div className="text-white font-medium text-sm">{player.name}</div>
                    <div className={`text-xs px-2 py-0.5 rounded-full mt-2 inline-block ${getRoleColor(player.role)}`}>
                      {player.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Other Team Preview */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">{otherTeam.name} Squad</h3>
          <button
            onClick={() => setActiveTeam(activeTeam === 0 ? 1 : 0)}
            className="text-blue-400 hover:text-blue-300 text-sm font-medium"
          >
            View Full Squad →
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {otherTeam.players.slice(0, 8).map((player) => (
            <div key={player.id} className="bg-gray-800/50 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <div className="text-white font-medium text-sm">{player.name}</div>
                {player.isCaptain && (
                  <span className="text-yellow-400 text-xs">©</span>
                )}
              </div>
              <div className={`text-xs px-2 py-0.5 rounded-full mt-2 inline-block ${getRoleColor(player.role)}`}>
                {player.role}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Squad Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {match.teams.map((team) => (
          <div key={team.id} className="bg-gray-900/50 rounded-xl p-6 border border-gray-700">
            <h4 className="text-lg font-semibold text-white mb-4">{team.name} Squad Summary</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-gray-400 text-sm">Total Players</div>
                <div className="text-2xl font-bold text-white">{team.players.length}</div>
              </div>
              <div>
                <div className="text-gray-400 text-sm">Batsmen</div>
                <div className="text-2xl font-bold text-red-400">
                  {team.players.filter(p => p.role === 'Batsman').length}
                </div>
              </div>
              <div>
                <div className="text-gray-400 text-sm">Bowlers</div>
                <div className="text-2xl font-bold text-blue-400">
                  {team.players.filter(p => p.role === 'Bowler').length}
                </div>
              </div>
              <div>
                <div className="text-gray-400 text-sm">All-rounders</div>
                <div className="text-2xl font-bold text-green-400">
                  {team.players.filter(p => p.role === 'All-rounder').length}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}