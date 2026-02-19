// app/components/scorecard/BowlingScorecard.tsx
interface BowlingScorecardProps {
  bowling: Array<{
    name: string;
    overs: number;
    maidens: number;
    runs: number;
    wickets: number;
    economy: number;
    extras: number;
    dots: number;
  }>;
}

export default function BowlingScorecard({ bowling }: BowlingScorecardProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-800">
            <th className="text-left py-3 px-4 text-gray-400 font-medium">Bowler</th>
            <th className="text-right py-3 px-4 text-gray-400 font-medium">O</th>
            <th className="text-right py-3 px-4 text-gray-400 font-medium">M</th>
            <th className="text-right py-3 px-4 text-gray-400 font-medium">R</th>
            <th className="text-right py-3 px-4 text-gray-400 font-medium">W</th>
            <th className="text-right py-3 px-4 text-gray-400 font-medium">Econ</th>
            <th className="text-right py-3 px-4 text-gray-400 font-medium">Dots</th>
          </tr>
        </thead>
        <tbody>
          {bowling.map((bowler, index) => (
            <tr key={index} className="border-b border-gray-800/50 hover:bg-gray-800/30">
              <td className="py-3 px-4">
                <span className="text-white font-medium">{bowler.name}</span>
              </td>
              <td className="text-right py-3 px-4 text-white">{bowler.overs}</td>
              <td className="text-right py-3 px-4 text-gray-300">{bowler.maidens}</td>
              <td className="text-right py-3 px-4 text-white">{bowler.runs}</td>
              <td className="text-right py-3 px-4">
                <span className="text-red-400 font-bold">{bowler.wickets}</span>
              </td>
              <td className="text-right py-3 px-4">
                <span className={`font-medium ${
                  bowler.economy < 5 ? 'text-green-400' :
                  bowler.economy < 7 ? 'text-yellow-400' :
                  'text-red-400'
                }`}>
                  {bowler.economy.toFixed(1)}
                </span>
              </td>
              <td className="text-right py-3 px-4 text-blue-400">{bowler.dots}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}