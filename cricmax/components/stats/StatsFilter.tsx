// app/components/stats/StatsFilter.tsx
'use client';

interface StatsFilterProps {
  activeFormat?: string;
  onFormatChange?: (format: string) => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  teamFilter?: string;
  onTeamChange?: (team: string) => void;
  yearFilter?: string;
  onYearChange?: (year: string) => void;
  teams?: string[];
  years?: string[];
}

export default function StatsFilter({
  activeFormat = 'ODI',
  onFormatChange = () => {},
  searchQuery = '',
  onSearchChange = () => {},
  teamFilter,
  onTeamChange,
  yearFilter,
  onYearChange,
  teams = [],
  years = [],
}: StatsFilterProps) {
  
  const formats = ['ODI', 'Test', 'T20'];

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700 mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Format Filter */}
        <div>
          <label className="block text-gray-400 text-sm mb-2">Format</label>
          <div className="flex flex-wrap gap-2">
            {formats.map((format) => (
              <button
                key={format}
                onClick={() => onFormatChange(format)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeFormat === format
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {format}
              </button>
            ))}
          </div>
        </div>

        {/* Search Filter */}
        <div className="lg:col-span-2">
          <label className="block text-gray-400 text-sm mb-2">Search Player</label>
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by player name or team..."
              className="w-full px-4 py-2 pl-10 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
            <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-2.5 text-gray-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Team Filter */}
        {onTeamChange && (
          <div>
            <label className="block text-gray-400 text-sm mb-2">Team</label>
            <select
              value={teamFilter}
              onChange={(e) => onTeamChange(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
            >
              <option value="all">All Teams</option>
              {teams.map((team) => (
                <option key={team} value={team}>{team}</option>
              ))}
            </select>
          </div>
        )}

        {/* Year Filter */}
        {onYearChange && (
          <div>
            <label className="block text-gray-400 text-sm mb-2">Year</label>
            <select
              value={yearFilter}
              onChange={(e) => onYearChange(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
            >
              <option value="all">All Years</option>
              {years.map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Active Filters */}
      {(searchQuery || teamFilter || yearFilter) && (
        <div className="mt-4 pt-4 border-t border-gray-800">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-gray-400 text-sm">Active Filters:</span>
            
            {searchQuery && (
              <span className="px-3 py-1 bg-blue-900/30 text-blue-400 text-xs rounded-full flex items-center gap-1">
                Search: {searchQuery}
                <button onClick={() => onSearchChange('')} className="ml-1 hover:text-white">✕</button>
              </span>
            )}
            
            {teamFilter && teamFilter !== 'all' && (
              <span className="px-3 py-1 bg-purple-900/30 text-purple-400 text-xs rounded-full flex items-center gap-1">
                Team: {teamFilter}
                <button onClick={() => onTeamChange?.('all')} className="ml-1 hover:text-white">✕</button>
              </span>
            )}
            
            {yearFilter && yearFilter !== 'all' && (
              <span className="px-3 py-1 bg-yellow-900/30 text-yellow-400 text-xs rounded-full flex items-center gap-1">
                Year: {yearFilter}
                <button onClick={() => onYearChange?.('all')} className="ml-1 hover:text-white">✕</button>
              </span>
            )}
            
            <button
              onClick={() => {
                onSearchChange('');
                onTeamChange?.('all');
                onYearChange?.('all');
              }}
              className="text-gray-400 hover:text-white text-xs font-medium"
            >
              Clear All
            </button>
          </div>
        </div>
      )}
    </div>
  );
}