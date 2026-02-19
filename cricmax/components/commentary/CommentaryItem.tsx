// app/components/commentary/CommentaryItem.tsx
import { motion } from 'framer-motion';

interface CommentaryItemProps {
  commentary: {
    over: number;
    ball: number;
    text: string;
    event: 'NORMAL' | 'WICKET' | 'FOUR' | 'SIX' | 'MILESTONE';
    runs: number;
    batsman: string;
    bowler: string;
    timestamp: string;
  };
  index: number;
  id?: string;
}

export default function CommentaryItem({ commentary, index, id }: CommentaryItemProps) {
  const getEventIcon = (event: string) => {
    switch (event) {
      case 'WICKET': return '🎯';
      case 'FOUR': return '4️⃣';
      case 'SIX': return '6️⃣';
      case 'MILESTONE': return '⭐';
      default: return '•';
    }
  };

  const getEventColor = (event: string) => {
    switch (event) {
      case 'WICKET': return 'text-red-400 bg-red-900/30';
      case 'FOUR': return 'text-blue-400 bg-blue-900/30';
      case 'SIX': return 'text-green-400 bg-green-900/30';
      case 'MILESTONE': return 'text-yellow-400 bg-yellow-900/30';
      default: return 'text-gray-400 bg-gray-800';
    }
  };

  const getRunColor = (runs: number) => {
    if (runs === 0) return 'text-gray-500';
    if (runs === 4) return 'text-blue-400';
    if (runs === 6) return 'text-green-400';
    if (runs >= 1 && runs <= 3) return 'text-white';
    return 'text-yellow-400';
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      id={id}
      className="flex gap-4 p-4 rounded-xl hover:bg-gray-800/30 transition-colors"
    >
      {/* Ball Info */}
      <div className="flex-shrink-0">
        <div className={`w-12 h-12 rounded-full flex flex-col items-center justify-center ${getEventColor(commentary.event)}`}>
          <div className="text-lg">{getEventIcon(commentary.event)}</div>
          <div className="text-xs font-mono mt-0.5">
            {commentary.over}.{commentary.ball}
          </div>
        </div>
      </div>

      {/* Commentary Content */}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <span className={`text-xl font-bold ${getRunColor(commentary.runs)}`}>
              {commentary.runs === 0 ? '•' : commentary.runs}
            </span>
            <div className="text-sm text-gray-300">
              <span className="text-white font-medium">{commentary.batsman}</span>
              <span className="mx-2">vs</span>
              <span className="text-white font-medium">{commentary.bowler}</span>
            </div>
          </div>
          <div className="text-gray-500 text-sm">
            {commentary.timestamp}
          </div>
        </div>
        
        <p className="text-gray-300">
          {commentary.text}
        </p>

        {/* Wicket Details */}
        {commentary.event === 'WICKET' && (
          <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-red-900/20 text-red-400 rounded-full text-sm">
            <span>WICKET!</span>
            <span>⚡</span>
          </div>
        )}

        {/* Boundary Details */}
        {commentary.event === 'FOUR' && (
          <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-blue-900/20 text-blue-400 rounded-full text-sm">
            <span>BOUNDARY!</span>
            <span>🚀</span>
          </div>
        )}

        {commentary.event === 'SIX' && (
          <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-green-900/20 text-green-400 rounded-full text-sm">
            <span>MASSIVE SIX!</span>
            <span>💥</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}