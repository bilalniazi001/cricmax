// app/(routes)/matches/[matchId]/commentary/page.tsx
'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import CommentaryItem from '@/components/commentary/CommentaryItem';
import OverSummary from '@/components/commentary/OverSummary';
import KeyMoments from '@/components/commentary/KeyMoments';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import { Commentary, Match } from '../../../../../../types/cricket';

export default function CommentaryPage() {
  const params = useParams();
  const matchId = params.matchId as string;
  
  const [match, setMatch] = useState<Match | null>(null);
  const [commentary, setCommentary] = useState<Commentary[]>([]);
  const [loading, setLoading] = useState(true);
  const [autoScroll, setAutoScroll] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedOver, setSelectedOver] = useState<number | null>(null);

  useEffect(() => {
    fetchCommentary();
  }, [matchId]);

  useEffect(() => {
    if (autoScroll && commentary.length > 0) {
      const lastComment = document.getElementById(`comment-${commentary.length - 1}`);
      lastComment?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [commentary, autoScroll]);

  const fetchCommentary = async () => {
    try {
      const response = await fetch(`/api/matches/${matchId}/commentary`);
      const data = await response.json();
      setMatch(data.match);
      setCommentary(data.commentary || []);
    } catch (error) {
      console.error('Error fetching commentary:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCommentary = commentary.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'wickets') return item.event === 'WICKET';
    if (filter === 'boundaries') return item.event === 'FOUR' || item.event === 'SIX';
    if (filter === 'milestones') return item.event === 'MILESTONE';
    return true;
  });

  const overs = Array.from(new Set(commentary.map(c => c.over))).sort((a, b) => a - b);
  const groupedByOver = commentary.reduce((acc, item) => {
    if (!acc[item.over]) acc[item.over] = [];
    acc[item.over].push(item);
    return acc;
  }, {} as Record<number, Commentary[]>);

  const keyMoments = commentary.filter(c => 
    ['WICKET', 'SIX', 'FOUR', 'MILESTONE'].includes(c.event)
  );

  if (loading) {
    return <LoadingSpinner message="Loading commentary..." />;
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Ball-by-Ball Commentary</h1>
        <div className="flex items-center justify-between">
          <div className="text-gray-400">
            {match?.title} • Live updates
          </div>
          <button
            onClick={() => setAutoScroll(!autoScroll)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              autoScroll
                ? 'bg-green-600 text-white'
                : 'bg-gray-800 text-gray-400'
            }`}
          >
            Auto-scroll: {autoScroll ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400'}`}
        >
          All Balls
        </button>
        <button
          onClick={() => setFilter('wickets')}
          className={`px-4 py-2 rounded-lg ${filter === 'wickets' ? 'bg-red-600 text-white' : 'bg-gray-800 text-gray-400'}`}
        >
          Wickets Only
        </button>
        <button
          onClick={() => setFilter('boundaries')}
          className={`px-4 py-2 rounded-lg ${filter === 'boundaries' ? 'bg-green-600 text-white' : 'bg-gray-800 text-gray-400'}`}
        >
          Boundaries
        </button>
        <button
          onClick={() => setFilter('milestones')}
          className={`px-4 py-2 rounded-lg ${filter === 'milestones' ? 'bg-yellow-600 text-white' : 'bg-gray-800 text-gray-400'}`}
        >
          Milestones
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Commentary Feed */}
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6">
            <h3 className="text-xl font-bold text-white mb-6">Commentary Feed</h3>
            
            {/* Over Navigation */}
            <div className="flex flex-wrap gap-2 mb-6">
              {overs.map(over => (
                <button
                  key={over}
                  onClick={() => setSelectedOver(over)}
                  className={`px-3 py-1 rounded-lg text-sm ${
                    selectedOver === over
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  Over {over}
                </button>
              ))}
            </div>

            {/* Commentary Items */}
            <div className="space-y-6 max-h-[600px] overflow-y-auto pr-4 custom-scrollbar">
              {selectedOver ? (
                groupedByOver[selectedOver]?.map((item, index) => (
                  <CommentaryItem 
                    key={item.id} 
                    commentary={item} 
                    index={index}
                  />
                ))
              ) : filteredCommentary.length > 0 ? (
                filteredCommentary.map((item, index) => (
                  <CommentaryItem 
                    key={item.id} 
                    commentary={item} 
                    index={index}
                    id={`comment-${index}`}
                  />
                ))
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-400">No commentary available for this filter</p>
                </div>
              )}
            </div>

            {/* Load More */}
            {commentary.length > 50 && (
              <div className="text-center mt-6 pt-6 border-t border-gray-800">
                <button className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors">
                  Load Earlier Commentary
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Key Moments */}
          <div className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6">
            <h3 className="text-xl font-bold text-white mb-6">Key Moments</h3>
            <KeyMoments moments={keyMoments.slice(0, 10)} />
          </div>

          {/* Over Summary */}
          {overs.length > 0 && (
            <div className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6">
              <h3 className="text-xl font-bold text-white mb-6">Recent Overs</h3>
              <div className="space-y-4">
                {overs.slice(-5).reverse().map(over => (
                  <OverSummary
                    key={over}
                    over={over}
                    commentary={groupedByOver[over]}
                    onClick={() => setSelectedOver(over)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Match Info */}
          {match && (
            <div className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6">
              <h3 className="text-xl font-bold text-white mb-6">Match Info</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-400">Venue</span>
                  <span className="text-white">{match.venue}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Toss</span>
                  <span className="text-white">{match.toss || 'Not available'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Umpires</span>
                  <span className="text-white text-right">
                    {match.umpires?.join(', ') || 'TBA'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">TV Umpire</span>
                  <span className="text-white">{match.tvUmpire || 'TBA'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Match Referee</span>
                  <span className="text-white">{match.referee || 'TBA'}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Commentary Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="text-3xl font-bold text-white text-center">
            {commentary.length}
          </div>
          <div className="text-gray-400 text-center text-sm mt-2">Total Balls</div>
        </div>
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="text-3xl font-bold text-red-400 text-center">
            {commentary.filter(c => c.event === 'WICKET').length}
          </div>
          <div className="text-gray-400 text-center text-sm mt-2">Wickets</div>
        </div>
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="text-3xl font-bold text-green-400 text-center">
            {commentary.filter(c => c.event === 'SIX').length}
          </div>
          <div className="text-gray-400 text-center text-sm mt-2">Sixes</div>
        </div>
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="text-3xl font-bold text-blue-400 text-center">
            {commentary.filter(c => c.event === 'FOUR').length}
          </div>
          <div className="text-gray-400 text-center text-sm mt-2">Fours</div>
        </div>
      </div>

      {/* Refresh Button */}
      <div className="text-center mt-8">
        <button
          onClick={fetchCommentary}
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all font-medium"
        >
          ↻ Refresh Commentary
        </button>
      </div>
    </div>
  );
}