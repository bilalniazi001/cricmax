// app/(routes)/matches/[matchId]/scorecard/page.tsx
'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import BattingScorecard from '@/components/scorecard/BattingScorecard';
import BowlingScorecard from '@/components/scorecard/BowlingScorecard';
import FallOfWickets from '@/components/scorecard/FallofWickets';
import PartnershipChart from '@/components/scorecard/PartnershipChart';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { Match, Innings } from '../../../../../../types/cricket';

export default function ScorecardPage() {
  const params = useParams();
  const matchId = params.matchId as string;
  
  const [match, setMatch] = useState<Match | null>(null);
  const [innings, setInnings] = useState<Innings[]>([]);
  const [activeInnings, setActiveInnings] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchScorecard();
  }, [matchId]);

  const fetchScorecard = async () => {
    try {
      const response = await fetch(`/api/matches/${matchId}/scorecard`);
      const data = await response.json();
      setMatch(data.match);
      setInnings(data.innings || []);
    } catch (error) {
      console.error('Error fetching scorecard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading scorecard..." />;
  }

  if (!match) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-white mb-4">Scorecard Not Available</h2>
        <p className="text-gray-400">The scorecard for this match is not yet available.</p>
      </div>
    );
  }

  const currentInnings = innings.find(i => i.number === activeInnings);

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Match Scorecard</h1>
        <div className="text-gray-400">
          {match.title} • {match.venue}
        </div>
      </div>

      {/* Innings Selector */}
      {innings.length > 0 && (
        <div className="flex flex-wrap gap-3 mb-8">
          {innings.map((inning) => (
            <button
              key={inning.id}
              onClick={() => setActiveInnings(inning.number)}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                activeInnings === inning.number
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/30'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              {inning.team} - {inning.runs}/{inning.wickets} ({inning.overs})
            </button>
          ))}
        </div>
      )}

      {/* Scorecard Content */}
      <div className="space-y-8">
        {/* Batting Scorecard */}
        {currentInnings && currentInnings.batting && (
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700">
            <h3 className="text-xl font-bold text-white mb-6">Batting</h3>
            <BattingScorecard batting={currentInnings.batting} />
          </div>
        )}

        {/* Bowling Scorecard */}
        {currentInnings && currentInnings.bowling && (
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700">
            <h3 className="text-xl font-bold text-white mb-6">Bowling</h3>
            <BowlingScorecard bowling={currentInnings.bowling} />
          </div>
        )}

        {/* Extras & Fall of Wickets */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {currentInnings && (
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700">
              <h3 className="text-xl font-bold text-white mb-6">Extras & Totals</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-1">
                    {currentInnings.extras?.total || 0}
                  </div>
                  <div className="text-gray-400 text-sm">Extras</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">
                    {currentInnings.runs}
                  </div>
                  <div className="text-gray-400 text-sm">Total Runs</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">
                    {currentInnings.wickets}
                  </div>
                  <div className="text-gray-400 text-sm">Wickets</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">
                    {currentInnings.overs}
                  </div>
                  <div className="text-gray-400 text-sm">Overs</div>
                </div>
              </div>
              
              {currentInnings.extras && (
                <div className="mt-6 pt-6 border-t border-gray-800">
                  <div className="grid grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-xl font-semibold text-white">
                        {currentInnings.extras.byes || 0}
                      </div>
                      <div className="text-gray-400 text-sm">Byes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-semibold text-white">
                        {currentInnings.extras.legbyes || 0}
                      </div>
                      <div className="text-gray-400 text-sm">Leg Byes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-semibold text-white">
                        {currentInnings.extras.wides || 0}
                      </div>
                      <div className="text-gray-400 text-sm">Wides</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-semibold text-white">
                        {currentInnings.extras.noballs || 0}
                      </div>
                      <div className="text-gray-400 text-sm">No Balls</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Fall of Wickets */}
          {currentInnings && currentInnings.fallOfWickets && (
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700">
              <h3 className="text-xl font-bold text-white mb-6">Fall of Wickets</h3>
              <FallOfWickets wickets={currentInnings.fallOfWickets} />
            </div>
          )}
        </div>

        {/* Partnerships */}
        {currentInnings && currentInnings.partnerships && (
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700">
            <h3 className="text-xl font-bold text-white mb-6">Partnerships</h3>
            <PartnershipChart data={currentInnings.partnerships.map((p: any) => ({
              player1: p.players?.[0] || 'Unknown',
              player2: p.players?.[1] || 'Unknown',
              runs: p.runs || 0,
              balls: p.balls || 0,
            }))} />
          </div>
        )}
      </div>

      {/* Match Summary */}
      {match.result && (
        <div className="mt-12 bg-gradient-to-r from-gray-900 to-blue-900/20 rounded-2xl p-8 border border-gray-700">
          <h3 className="text-2xl font-bold text-white mb-6">Match Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Result</h4>
              <div className="text-3xl font-bold text-green-400 mb-2">
                {typeof match.result === 'string' ? match.result : (match.result.winner ? `${match.result.winner} won by ${match.result.margin}` : 'Match Result')}
              </div>
              {typeof match.result !== 'string' && match.result.description && (
                <p className="text-gray-300">{match.result.description}</p>
              )}
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Awards</h4>
              {match.manOfTheMatch && (
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-yellow-900/30 flex items-center justify-center">
                    <span className="text-2xl">🏆</span>
                  </div>
                  <div>
                    <div className="text-white font-semibold">Man of the Match</div>
                    <div className="text-yellow-400">{match.manOfTheMatch}</div>
                  </div>
                </div>
              )}
              
              {match.points && (
                <div className="mt-4">
                  <div className="text-white font-semibold mb-2">Points</div>
                  <div className="text-gray-300">{match.points}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Print/Download Options */}
      <div className="flex justify-end gap-4 mt-8">
        <button className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors">
          📄 Print Scorecard
        </button>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          ⬇ Download PDF
        </button>
      </div>
    </div>
  );
}