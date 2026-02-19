// app/components/matches/LiveScoreCard.tsx - COMPLETE FIXED VERSION
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface Team {
  id: string;
  name: string;
  code: string;
  score?: string;
  overs?: string;
  logo?: string;
  players?: Array<{
    name: string;
    runs: number;
    balls: number;
    isBatting: boolean;
    isOut: boolean;
  }>;
}

interface LiveScoreCardProps {
  match: {
    id: string;
    title: string;
    teams: Team[];
    venue: string;
    status: string;
    currentScore?: {
      runs: number;
      wickets: number;
      overs: number;
      runRate: number;
      requiredRunRate?: number;
      target?: number;
    };
    commentary?: Array<{
      text: string;
      timestamp: string;
      over: number;
      ball: number;
    }>;
    batsmen?: Array<{
      name: string;
      runs: number;
      balls: number;
      fours: number;
      sixes: number;
      strikeRate: number;
    }>;
    bowlers?: Array<{
      name: string;
      overs: number;
      maidens: number;
      runs: number;
      wickets: number;
      economy: number;
    }>;
  };
}

export default function LiveScoreCard({ match }: LiveScoreCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentScore = match.currentScore || { 
    runs: 0, 
    wickets: 0, 
    overs: 0, 
    runRate: 0 
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 overflow-hidden"
    >
      {/* Live Indicator with Timer */}
      <div className="absolute top-4 right-4 z-10">
        <div className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-700 text-white px-3 py-1.5 rounded-full text-sm font-medium shadow-lg">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          LIVE
          <span className="text-xs font-mono">{formatTime(timeElapsed)}</span>
        </div>
      </div>

      <div className="p-6">
        {/* Match Title */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-2">{match.title}</h3>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span className="text-blue-400">📍</span>
            <span>{match.venue}</span>
          </div>
        </div>

        {/* Teams and Scores */}
        <div className="space-y-6">
          {match.teams.map((team, index) => (
            <div key={team.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`relative w-10 h-10 rounded-full ${
                  index === 0 ? 'bg-gradient-to-br from-red-900/30 to-gray-700' : 'bg-gray-700'
                } flex items-center justify-center`}>
                  {team.logo ? (
                    <img src={team.logo} alt={team.name} className="w-6 h-6" />
                  ) : (
                    <span className="text-white font-bold">{team.code}</span>
                  )}
                  {index === 0 && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-gray-900"></div>
                  )}
                </div>
                <div>
                  <div className="text-white font-semibold">{team.name}</div>
                  {team.score && (
                    <div className="text-gray-400 text-sm">
                      {team.score} {team.overs && `(${team.overs})`}
                    </div>
                  )}
                </div>
              </div>
              {index === 0 && (
                <div className="text-right">
                  <div className="text-3xl font-bold text-red-400">{currentScore.runs}</div>
                  <div className="text-gray-400">
                    {currentScore.wickets}/{currentScore.overs.toFixed(1)}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Current Score Details */}
        <div className="mt-6 pt-6 border-t border-gray-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-sm text-gray-400">Run Rate</div>
              <div className="text-xl font-bold text-green-400">
                {currentScore.runRate.toFixed(2)}
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-400">Req. RR</div>
              <div className="text-xl font-bold text-yellow-400">
                {currentScore.requiredRunRate?.toFixed(2) || '-'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-400">Target</div>
              <div className="text-xl font-bold text-white">
                {currentScore.target || '-'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-400">Partnership</div>
              <div className="text-xl font-bold text-blue-400">
                {(match.batsmen?.[0]?.runs || 0) + (match.batsmen?.[1]?.runs || 0)}
              </div>
            </div>
          </div>
        </div>

        {/* Batsmen Info */}
        {match.batsmen && match.batsmen.length > 0 && (
          <div className="mt-6 pt-6 border-t border-gray-800">
            <h4 className="text-sm font-medium text-gray-400 mb-3">Current Batsmen</h4>
            <div className="space-y-3">
              {match.batsmen.slice(0, 2).map((batsman, idx) => (
                <div key={idx} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${batsman.runs > 30 ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                    <span className="text-white font-medium">{batsman.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-white font-bold">{batsman.runs}</span>
                    <span className="text-gray-400 text-sm ml-2">({batsman.balls})</span>
                    <span className="text-green-400 text-sm ml-2">SR: {batsman.strikeRate.toFixed(1)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Expand Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full mt-6 py-3 bg-gray-800 text-gray-400 rounded-lg hover:bg-gray-700 hover:text-white transition-colors flex items-center justify-center gap-2"
        >
          {isExpanded ? 'Hide' : 'Show'} Details
          <span className={`transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
            ▼
          </span>
        </button>

        {/* Expanded Details */}
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="mt-4 pt-4 border-t border-gray-800"
          >
            {/* Recent Commentary */}
            {match.commentary && match.commentary.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-400 mb-3">Recent Commentary</h4>
                <div className="space-y-3 max-h-32 overflow-y-auto pr-2">
                  {match.commentary.slice(-3).map((comment, index) => (
                    <div key={index} className="text-sm">
                      <div className="flex justify-between mb-1">
                        <span className="text-blue-400 font-mono">
                          {comment.over}.{comment.ball}
                        </span>
                        <span className="text-gray-500 text-xs">{comment.timestamp}</span>
                      </div>
                      <p className="text-gray-300">{comment.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bowlers */}
            {match.bowlers && match.bowlers.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-400 mb-3">Current Bowlers</h4>
                <div className="grid grid-cols-2 gap-4">
                  {match.bowlers.slice(0, 2).map((bowler, idx) => (
                    <div key={idx} className="bg-gray-800/50 rounded-lg p-3">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white font-medium">{bowler.name}</span>
                        <span className="text-red-400 text-sm">{bowler.wickets}/{bowler.runs}</span>
                      </div>
                      <div className="text-xs text-gray-400">
                        {bowler.overs} overs • ER: {bowler.economy.toFixed(1)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <Link
            href={`/matches/${match.id}`}
            className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all text-center font-medium"
          >
            Full Scorecard
          </Link>
          <button className="px-4 py-2.5 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 transition-all">
            🎥 Watch Live
          </button>
        </div>
      </div>
    </motion.div>
  );
}