// components/commentary/OverSummary.tsx
import React from 'react';
import { Commentary } from '../../../types/cricket';

interface OverSummaryProps {
  over: number;
  commentary: Commentary[];
  onClick: () => void;
}

export default function OverSummary({ over, commentary, onClick }: OverSummaryProps) {
  const runs = commentary.reduce((sum, c) => sum + c.runs, 0);
  const wickets = commentary.filter(c => c.event === 'WICKET').length;

  return (
    <div 
      onClick={onClick}
      className="bg-gray-800 p-3 rounded border border-gray-700 text-white cursor-pointer hover:bg-gray-700 transition"
    >
      <div className="text-sm font-semibold">Over {over}</div>
      <div className="text-xs text-gray-400 mt-1">
        Runs: {runs} | Wickets: {wickets}
      </div>
    </div>
  );
}
