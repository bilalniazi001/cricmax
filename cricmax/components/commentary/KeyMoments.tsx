// app/components/commentary/KeyMoments.tsx
interface KeyMomentsProps {
  moments: Array<{
    over: number;
    ball: number;
    text: string;
    event: string;
    batsman: string;
    bowler: string;
  }>;
}

export default function KeyMoments({ moments }: KeyMomentsProps) {
  const getEventColor = (event: string) => {
    switch (event) {
      case 'WICKET': return 'border-red-500 bg-red-900/10';
      case 'SIX': return 'border-green-500 bg-green-900/10';
      case 'FOUR': return 'border-blue-500 bg-blue-900/10';
      case 'MILESTONE': return 'border-yellow-500 bg-yellow-900/10';
      default: return 'border-gray-500 bg-gray-800/10';
    }
  };

  const getEventIcon = (event: string) => {
    switch (event) {
      case 'WICKET': return '🎯';
      case 'SIX': return '💥';
      case 'FOUR': return '🚀';
      case 'MILESTONE': return '⭐';
      default: return '⚡';
    }
  };

  return (
    <div className="space-y-3">
      {moments.map((moment, index) => (
        <div
          key={index}
          className={`p-3 rounded-lg border-l-4 ${getEventColor(moment.event)} hover:scale-[1.02] transition-transform cursor-pointer`}
        >
          <div className="flex items-start gap-3">
            <div className="text-2xl">{getEventIcon(moment.event)}</div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <div className="text-white font-medium">
                  {moment.batsman} vs {moment.bowler}
                </div>
                <div className="text-gray-400 text-sm font-mono">
                  {moment.over}.{moment.ball}
                </div>
              </div>
              <p className="text-gray-300 text-sm">{moment.text}</p>
              <div className="mt-2 text-xs text-gray-400 capitalize">
                {moment.event.toLowerCase()}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}