// app/components/matches/CalendarView.tsx
'use client';

import { useState } from 'react';

interface CalendarViewProps {
  matches: Array<{
    id: string;
    title: string;
    startTime: string;
    series: string;
    teams: Array<{ name: string; code: string }>;
  }>;
}

export default function CalendarView({ matches }: CalendarViewProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  // Group matches by date
  const matchesByDate = matches.reduce((acc, match) => {
    const date = new Date(match.startTime);
    const dateKey = date.toDateString();
    
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push(match);
    
    return acc;
  }, {} as Record<string, typeof matches>);

  // Get days in month
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  // Navigation
  const goToPreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const goToToday = () => {
    const now = new Date();
    setCurrentMonth(now.getMonth());
    setCurrentYear(now.getFullYear());
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h3 className="text-xl font-bold text-white">Match Calendar</h3>
          <span className="px-3 py-1 bg-blue-900/30 text-blue-400 text-sm rounded-full">
            {monthNames[currentMonth]} {currentYear}
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={goToPreviousMonth}
            className="p-2 rounded-lg bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white"
          >
            ←
          </button>
          <button
            onClick={goToToday}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Today
          </button>
          <button
            onClick={goToNextMonth}
            className="p-2 rounded-lg bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white"
          >
            →
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2 mb-6">
        {/* Day headers */}
        {dayNames.map((day) => (
          <div key={day} className="text-center py-2 text-gray-400 text-sm font-medium">
            {day}
          </div>
        ))}

        {/* Empty cells for days before first day of month */}
        {Array.from({ length: firstDayOfMonth }).map((_, index) => (
          <div key={`empty-${index}`} className="h-24"></div>
        ))}

        {/* Days of the month */}
        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;
          const date = new Date(currentYear, currentMonth, day);
          const dateKey = date.toDateString();
          const dayMatches = matchesByDate[dateKey] || [];
          const isToday = date.toDateString() === new Date().toDateString();

          return (
            <div
              key={day}
              className={`min-h-24 p-2 rounded-lg border ${
                isToday
                  ? 'border-blue-500 bg-blue-900/10'
                  : dayMatches.length > 0
                  ? 'border-gray-600 bg-gray-800/30'
                  : 'border-gray-800 bg-gray-900/20'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className={`text-sm font-medium ${
                  isToday ? 'text-blue-400' : 'text-gray-400'
                }`}>
                  {day}
                </span>
                {dayMatches.length > 0 && (
                  <span className="text-xs px-1.5 py-0.5 bg-red-900/30 text-red-400 rounded">
                    {dayMatches.length}
                  </span>
                )}
              </div>

              {/* Matches for this day */}
              <div className="space-y-1 max-h-16 overflow-y-auto">
                {dayMatches.slice(0, 2).map((match) => (
                  <div
                    key={match.id}
                    className="text-xs p-1.5 bg-gray-800/50 rounded hover:bg-gray-700 cursor-pointer"
                  >
                    <div className="text-white truncate">
                      {match.teams[0].code} vs {match.teams[1].code}
                    </div>
                    <div className="text-gray-400 truncate text-[10px]">
                      {match.series}
                    </div>
                  </div>
                ))}
                {dayMatches.length > 2 && (
                  <div className="text-[10px] text-gray-500 text-center">
                    +{dayMatches.length - 2} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded border border-blue-500 bg-blue-900/10"></div>
          <span className="text-gray-400">Today</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded border border-gray-600 bg-gray-800/30"></div>
          <span className="text-gray-400">Matches Scheduled</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded border border-gray-800 bg-gray-900/20"></div>
          <span className="text-gray-400">No Matches</span>
        </div>
      </div>
    </div>
  );
}