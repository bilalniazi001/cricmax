// app/components/matches/ResultFilter.tsx
'use client';

interface ResultFilterProps {
  months: string[];
  formats: Array<{ id: string; label: string }>;
  resultTypes: Array<{ id: string; label: string }>;
  selectedMonth: string;
  selectedFormat: string;
  selectedResult: string;
  onMonthChange: (month: string) => void;
  onFormatChange: (format: string) => void;
  onResultChange: (result: string) => void;
}

export default function ResultFilter({
  months,
  formats,
  resultTypes,
  selectedMonth,
  selectedFormat,
  selectedResult,
  onMonthChange,
  onFormatChange,
  onResultChange,
}: ResultFilterProps) {
  return (
    <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700 mb-8">
      <h3 className="text-lg font-semibold text-white mb-4">Filter Results</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Month Filter */}
        <div>
          <label className="block text-gray-400 text-sm mb-2">Month</label>
          <select
            value={selectedMonth}
            onChange={(e) => onMonthChange(e.target.value)}
            className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
          >
            {months.map((month, index) => (
              <option key={index} value={index === 0 ? 'all' : (index - 1).toString()}>
                {month}
              </option>
            ))}
          </select>
        </div>

        {/* Format Filter */}
        <div>
          <label className="block text-gray-400 text-sm mb-2">Format</label>
          <div className="flex flex-wrap gap-2">
            {formats.map((format) => (
              <button
                key={format.id}
                onClick={() => onFormatChange(format.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  selectedFormat === format.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                {format.label}
              </button>
            ))}
          </div>
        </div>

        {/* Result Type Filter */}
        <div>
          <label className="block text-gray-400 text-sm mb-2">Result Type</label>
          <div className="flex flex-wrap gap-2">
            {resultTypes.map((result) => (
              <button
                key={result.id}
                onClick={() => onResultChange(result.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  selectedResult === result.id
                    ? result.id === 'won' ? 'bg-green-600 text-white' :
                      result.id === 'tied' ? 'bg-yellow-600 text-white' :
                      result.id === 'draw' ? 'bg-blue-600 text-white' :
                      result.id === 'abandoned' ? 'bg-red-600 text-white' :
                      'bg-gray-600 text-white'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                {result.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Filters */}
      <div className="mt-6 pt-6 border-t border-gray-800">
        <label className="block text-gray-400 text-sm mb-3">Quick Filters</label>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => {
              onMonthChange('all');
              onFormatChange('all');
              onResultChange('all');
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Clear All Filters
          </button>
          <button
            onClick={() => {
              const today = new Date();
              onMonthChange((today.getMonth()).toString());
            }}
            className="px-4 py-2 bg-gray-800 text-gray-400 rounded-lg hover:bg-gray-700"
          >
            This Month
          </button>
          <button
            onClick={() => onFormatChange('t20')}
            className="px-4 py-2 bg-gray-800 text-gray-400 rounded-lg hover:bg-gray-700"
          >
            T20 Only
          </button>
          <button
            onClick={() => onResultChange('won')}
            className="px-4 py-2 bg-gray-800 text-gray-400 rounded-lg hover:bg-gray-700"
          >
            Wins Only
          </button>
        </div>
      </div>
    </div>
  );
}