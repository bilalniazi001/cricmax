// app/components/scorecard/FallOfWickets.tsx
interface FallOfWicketsProps {
  wickets: Array<{
    wicket: number;
    runs: number;
    overs: number;
    batsman: string;
    partnership: number;
  }>;
}

export default function FallOfWickets({ wickets }: FallOfWicketsProps) {
  return (
    <div className="space-y-3">
      {wickets.map((wicket, index) => (
        <div
          key={index}
          className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg hover:bg-gray-800/50 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-red-900/30 flex items-center justify-center">
              <span className="text-red-400 font-bold">{wicket.wicket}</span>
            </div>
            <div>
              <div className="text-white font-medium">{wicket.batsman}</div>
              <div className="text-gray-400 text-sm">
                Partnership: {wicket.partnership} runs
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-white font-bold">
              {wicket.runs}/{wicket.wicket}
            </div>
            <div className="text-gray-400 text-sm">
              Over {wicket.overs}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}