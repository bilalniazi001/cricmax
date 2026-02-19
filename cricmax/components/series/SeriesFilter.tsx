// app/components/series/SeriesFilter.tsx
'use client';

interface SeriesFilterProps {
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  selectedFormat: string;
  onFormatChange: (format: string) => void;
  selectedYear: string;
  onYearChange: (year: string) => void;
}

export default function SeriesFilter({
  selectedStatus,
  onStatusChange,
  selectedFormat,
  onFormatChange,
  selectedYear,
  onYearChange,
}: SeriesFilterProps) {
  
  const statuses = [
    { id: 'all', label: 'All Series' },
    { id: 'Ongoing', label: 'Ongoing', color: 'green' },
    { id: 'Upcoming', label: 'Upcoming', color: 'blue' },
    { id: 'Completed', label: 'Completed', color: 'gray' },
  ];

  const formats = [
    { id: 'all', label: 'All Formats' },
    { id: 'Test', label: 'Test' },
    { id: 'ODI', label: 'ODI' },
    { id: 'T20', label: 'T20' },
    { id: 'League', label: 'League' },
  ];

  const years = [
    { id: 'all', label: 'All Years' },
    { id: '2024', label: '2024' },
    { id: '2023', label: '2023' },
    { id: '2022', label: '2022' },
    { id: '2021', label: '2021' },
    { id: '2020', label: '2020' },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Status Filter */}
        <div>
          <label className="block text-gray-400 text-sm mb-2">Status</label>
          <div className="flex flex-wrap gap-2">
            {statuses.map((status) => (
              <button
                key={status.id}
                onClick={() => onStatusChange(status.id)}
                className={`
                  px-4 py-2 rounded-lg text-sm font-medium transition-all
                  ${selectedStatus === status.id
                    ? status.id === 'all'
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                      : status.color === 'green'
                      ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg'
                      : status.color === 'blue'
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                      : 'bg-gradient-to-r from-gray-600 to-gray-700 text-white shadow-lg'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                  }
                `}
              >
                {status.label}
              </button>
            ))}
          </div>
        </div>

        {/* Format Filter */}
        <div>
          <label className="block text-gray-400 text-sm mb-2">Format</label>
          <div className="flex flex-wrap gap-2">
            {formats.map((format) => (
              <button
                key={format.id}
                onClick={() => onFormatChange(format.id)}
                className={`
                  px-4 py-2 rounded-lg text-sm font-medium transition-all
                  ${selectedFormat === format.id
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                  }
                `}
              >
                {format.label}
              </button>
            ))}
          </div>
        </div>

        {/* Year Filter */}
        <div>
          <label className="block text-gray-400 text-sm mb-2">Year</label>
          <div className="flex flex-wrap gap-2">
            {years.map((year) => (
              <button
                key={year.id}
                onClick={() => onYearChange(year.id)}
                className={`
                  px-4 py-2 rounded-lg text-sm font-medium transition-all
                  ${selectedYear === year.id
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                  }
                `}
              >
                {year.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active Filters Info */}
      {(selectedStatus !== 'all' || selectedFormat !== 'all' || selectedYear !== 'all') && (
        <div className="mt-4 pt-4 border-t border-gray-800">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-gray-400 text-sm">Active Filters:</span>
            
            {selectedStatus !== 'all' && (
              <span className="px-3 py-1 bg-blue-900/30 text-blue-400 text-xs rounded-full">
                Status: {selectedStatus}
              </span>
            )}
            
            {selectedFormat !== 'all' && (
              <span className="px-3 py-1 bg-purple-900/30 text-purple-400 text-xs rounded-full">
                Format: {selectedFormat}
              </span>
            )}
            
            {selectedYear !== 'all' && (
              <span className="px-3 py-1 bg-yellow-900/30 text-yellow-400 text-xs rounded-full">
                Year: {selectedYear}
              </span>
            )}
            
            <button
              onClick={() => {
                onStatusChange('all');
                onFormatChange('all');
                onYearChange('all');
              }}
              className="text-gray-400 hover:text-white text-xs font-medium ml-auto"
            >
              Clear All Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}