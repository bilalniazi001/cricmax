// app/components/stats/RecordCard.tsx
'use client';

import { Record } from '../../../types/stats';

interface RecordCardProps {
  record: Record;
}

export default function RecordCard({ record }: RecordCardProps) {
  
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Batting': return 'from-red-600 to-red-700';
      case 'Bowling': return 'from-blue-600 to-blue-700';
      case 'Team': return 'from-green-600 to-green-700';
      case 'Partnership': return 'from-purple-600 to-purple-700';
      case 'Fielding': return 'from-yellow-600 to-yellow-700';
      default: return 'from-gray-600 to-gray-700';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Batting': return '🏏';
      case 'Bowling': return '🎯';
      case 'Team': return '🏆';
      case 'Partnership': return '🤝';
      case 'Fielding': return '✋';
      default: return '⭐';
    }
  };

  return (
    <div className="group bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 hover:border-blue-600 transition-all duration-300 hover:scale-[1.02] overflow-hidden">
      <div className={`h-2 bg-gradient-to-r ${getCategoryColor(record.category)}`}></div>
      
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${getCategoryColor(record.category)} flex items-center justify-center`}>
            <span className="text-white text-2xl">{getCategoryIcon(record.category)}</span>
          </div>
          <div>
            <span className={`px-3 py-1 bg-gradient-to-r ${getCategoryColor(record.category)} text-white text-xs rounded-full`}>
              {record.category}
            </span>
            <p className="text-gray-400 text-xs mt-1">{record.format}</p>
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
          {record.title}
        </h3>

        <div className="mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-blue-400">{record.value}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
            <span className="text-white text-sm font-bold">
              {record.player.charAt(0)}
            </span>
          </div>
          <div>
            <div className="text-white font-semibold">{record.player}</div>
            <div className="text-gray-400 text-xs">{record.team} • {record.year}</div>
          </div>
        </div>

        {record.description && (
          <p className="text-gray-400 text-sm pt-4 border-t border-gray-800">
            {record.description}
          </p>
        )}
      </div>
    </div>
  );
}