// app/components/series/PointsTable.tsx
'use client';

import { PointsTableEntry } from '../../../types/series';
import { motion } from 'framer-motion';

interface PointsTableProps {
  entries: PointsTableEntry[];
  seriesName: string;
  showQualified?: boolean;
}

export default function PointsTable({ entries, seriesName, showQualified = false }: PointsTableProps) {
  
  const sortedEntries = [...entries].sort((a, b) => {
    if (a.points !== b.points) return b.points - a.points;
    if (a.netRunRate !== undefined && b.netRunRate !== undefined) {
      return b.netRunRate - a.netRunRate;
    }
    return 0;
  });

  const getFormColor = (result: string) => {
    switch (result) {
      case 'W': return 'bg-green-500';
      case 'L': return 'bg-red-500';
      case 'D': return 'bg-gray-500';
      case 'T': return 'bg-purple-500';
      case 'NR': return 'bg-blue-500';
      default: return 'bg-gray-600';
    }
  };

  const calculateNRR = (entry: PointsTableEntry) => {
    if (entry.netRunRate !== undefined) return entry.netRunRate.toFixed(3);
    
    const forRate = entry.for.overs > 0 ? entry.for.runs / entry.for.overs : 0;
    const againstRate = entry.against.overs > 0 ? entry.against.runs / entry.against.overs : 0;
    return (forRate - againstRate).toFixed(3);
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-800">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white">{seriesName} - Points Table</h3>
            <p className="text-gray-400 text-xs mt-1">Updated after all matches</p>
          </div>
          <div className="text-gray-400 text-sm">
            {sortedEntries.length} Teams
          </div>
        </div>
      </div>

      {/* Points Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-800/50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">#</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Team</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-400 uppercase tracking-wider">M</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-400 uppercase tracking-wider">W</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-400 uppercase tracking-wider">L</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-400 uppercase tracking-wider">D</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-400 uppercase tracking-wider">T</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-400 uppercase tracking-wider">NR</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-400 uppercase tracking-wider">Pts</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">NRR</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-400 uppercase tracking-wider">Form</th>
            </tr>
          </thead>
          
          <tbody className="divide-y divide-gray-800">
            {sortedEntries.map((entry, index) => {
              const isQualified = showQualified && index < 4;
              const nrr = calculateNRR(entry);
              
              return (
                <motion.tr
                  key={entry.teamId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`
                    hover:bg-gray-800/50 transition-colors
                    ${isQualified ? 'bg-green-900/10' : ''}
                    ${index === 0 ? 'bg-blue-900/10' : ''}
                  `}
                >
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className={`
                        w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                        ${index === 0 ? 'bg-yellow-900/30 text-yellow-400' :
                          index === 1 ? 'bg-gray-700 text-gray-300' :
                          index === 2 ? 'bg-orange-900/30 text-orange-400' :
                          'bg-gray-800 text-gray-400'}
                      `}>
                        {index + 1}
                      </span>
                      {isQualified && (
                        <span className="text-xs text-green-400 font-medium">Q</span>
                      )}
                    </div>
                  </td>
                  
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                        <span className="text-white text-sm font-bold">{entry.teamCode}</span>
                      </div>
                      <span className="text-white font-medium">{entry.teamName}</span>
                    </div>
                  </td>
                  
                  <td className="px-4 py-4 whitespace-nowrap text-center text-white">{entry.matches}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-center text-green-400 font-semibold">{entry.wins}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-center text-red-400 font-semibold">{entry.losses}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-center text-gray-400">{entry.draws || 0}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-center text-purple-400">{entry.ties || 0}</td>
                  <td className="px-4 py-4 whitespace-nowrap text-center text-blue-400">{entry.noResult || 0}</td>
                  
                  <td className="px-4 py-4 whitespace-nowrap text-center">
                    <span className="text-white font-bold text-lg">{entry.points}</span>
                  </td>
                  
                  <td className="px-4 py-4 whitespace-nowrap text-right">
                    <span className={`
                      font-mono text-sm font-medium
                      ${parseFloat(nrr) > 0 ? 'text-green-400' : 
                        parseFloat(nrr) < 0 ? 'text-red-400' : 
                        'text-gray-400'}
                    `}>
                      {parseFloat(nrr) > 0 ? '+' : ''}{nrr}
                    </span>
                  </td>
                  
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex justify-center gap-1">
                      {entry.form.slice(0, 5).map((result, idx) => (
                        <div
                          key={idx}
                          className={`w-6 h-6 ${getFormColor(result)} rounded-full flex items-center justify-center text-white text-xs font-bold`}
                          title={`Last match: ${result}`}
                        >
                          {result}
                        </div>
                      ))}
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="px-6 py-3 bg-gray-800/30 border-t border-gray-800 text-xs">
        <div className="flex flex-wrap items-center gap-4 text-gray-400">
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
            <span>Table Topper</span>
          </div>
          {showQualified && (
            <div className="flex items-center gap-1">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <span>Qualified</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            <span>W</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 bg-red-500 rounded-full"></span>
            <span>L</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 bg-gray-500 rounded-full"></span>
            <span>D/NR</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 bg-purple-500 rounded-full"></span>
            <span>T</span>
          </div>
          <div className="flex items-center gap-1 ml-auto">
            <span className="text-gray-500">NRR: Net Run Rate</span>
          </div>
        </div>
      </div>
    </div>
  );
}