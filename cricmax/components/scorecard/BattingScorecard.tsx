// app/components/scorecard/BattingScorecard.tsx
interface BattingScorecardProps {
  batting: Array<{
    name: string;
    runs: number;
    balls: number;
    fours: number;
    sixes: number;
    strikeRate: number;
    isOut: boolean;
    dismissal?: string;
    bowler?: string;
    fielder?: string;
    isBatting?: boolean;
  }>;
}

export default function BattingScorecard({ batting }: BattingScorecardProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-800">
            <th className="text-left py-3 px-4 text-gray-400 font-medium">Batter</th>
            <th className="text-right py-3 px-4 text-gray-400 font-medium">R</th>
            <th className="text-right py-3 px-4 text-gray-400 font-medium">B</th>
            <th className="text-right py-3 px-4 text-gray-400 font-medium">4s</th>
            <th className="text-right py-3 px-4 text-gray-400 font-medium">6s</th>
            <th className="text-right py-3 px-4 text-gray-400 font-medium">SR</th>
          </tr>
        </thead>
        <tbody>
          {batting.map((player, index) => (
            <tr 
              key={index} 
              className={`border-b border-gray-800/50 hover:bg-gray-800/30 ${
                player.isBatting ? 'bg-blue-900/10' : ''
              }`}
            >
              <td className="py-3 px-4">
                <div className="flex items-center gap-2">
                  <span className="text-white font-medium">{player.name}</span>
                  {player.isBatting && (
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-green-400 text-xs">Batting</span>
                    </div>
                  )}
                  {player.isOut && player.dismissal && (
                    <div className="text-red-400 text-sm">
                      {player.dismissal} 
                      {player.bowler && ` b ${player.bowler}`}
                      {player.fielder && ` c ${player.fielder}`}
                    </div>
                  )}
                </div>
              </td>
              <td className="text-right py-3 px-4">
                <span className={`text-xl font-bold ${
                  player.runs >= 100 ? 'text-yellow-400' :
                  player.runs >= 50 ? 'text-blue-400' :
                  player.runs >= 30 ? 'text-green-400' :
                  'text-white'
                }`}>
                  {player.runs}
                </span>
              </td>
              <td className="text-right py-3 px-4 text-gray-300">{player.balls}</td>
              <td className="text-right py-3 px-4">
                <span className="text-blue-400 font-medium">{player.fours}</span>
              </td>
              <td className="text-right py-3 px-4">
                <span className="text-green-400 font-medium">{player.sixes}</span>
              </td>
              <td className="text-right py-3 px-4">
                <span className={`font-medium ${
                  player.strikeRate >= 150 ? 'text-green-400' :
                  player.strikeRate >= 100 ? 'text-blue-400' :
                  player.strikeRate >= 70 ? 'text-yellow-400' :
                  'text-red-400'
                }`}>
                  {player.strikeRate.toFixed(1)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}