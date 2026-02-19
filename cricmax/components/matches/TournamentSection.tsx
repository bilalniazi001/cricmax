// app/components/matches/TournamentSection.tsx
'use client';

import { useState } from 'react';
import MatchCard from './MatchCard';
import { motion } from 'framer-motion';

interface TournamentSectionProps {
  title: string;
  tournamentId: string;
  matches: Array<any>;
}

export default function TournamentSection({ title, tournamentId, matches }: TournamentSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (matches.length === 0) return null;

  const displayedMatches = isExpanded ? matches : matches.slice(0, 3);

  return (
    <section className="mb-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-bold text-white">{title}</h2>
          <span className="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded-full">
            {matches.length} matches
          </span>
        </div>
        
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-blue-400 hover:text-blue-300 text-sm font-medium"
        >
          {isExpanded ? 'Show Less' : 'View All'}
        </button>
      </div>

      {/* Matches Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedMatches.map((match) => (
          <motion.div
            key={match.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <MatchCard match={match} />
          </motion.div>
        ))}
      </div>

      {/* Show More Button for Mobile */}
      {matches.length > 3 && !isExpanded && (
        <div className="mt-6 text-center md:hidden">
          <button
            onClick={() => setIsExpanded(true)}
            className="px-6 py-3 bg-gray-800 text-gray-400 rounded-lg hover:bg-gray-700 transition-colors"
          >
            Show More Matches (+{matches.length - 3})
          </button>
        </div>
      )}
    </section>
  );
}