// app/components/scorecard/PartnershipChart.tsx
import React from 'react';

interface PartnershipData {
  player1: string;
  player2: string;
  runs: number;
  balls: number;
}

interface PartnershipChartProps {
  data?: PartnershipData[];
}

export default function PartnershipChart({ data = [] }: PartnershipChartProps) {
  return (
    <div className="bg-gray-800 p-4 rounded border border-gray-700">
      <h3 className="text-white font-semibold mb-4">Partnerships</h3>
      {data.length === 0 ? (
        <p className="text-gray-400 text-sm">No partnership data available</p>
      ) : (
        <div className="space-y-2">
          {data.map((partnership, idx) => (
            <div key={idx} className="flex justify-between text-sm text-gray-300">
              <span>{partnership.player1} & {partnership.player2}</span>
              <span>{partnership.runs} ({partnership.balls})</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
