// app/components/matches/MatchTabs.tsx
'use client';

interface MatchTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  matchId: string;
}

export default function MatchTabs({ activeTab, onTabChange, matchId }: MatchTabsProps) {
  const tabs = [
    { id: 'scorecard', label: 'Scorecard', icon: '📊' },
    { id: 'commentary', label: 'Commentary', icon: '💬' },
    { id: 'squads', label: 'Squads', icon: '👥' },
    { id: 'stats', label: 'Stats', icon: '📈' },
    { id: 'highlights', label: 'Highlights', icon: '🎥' },
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all duration-300 ${
            activeTab === tab.id
              ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-900/30'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
          }`}
        >
          <span className="text-lg">{tab.icon}</span>
          {tab.label}
          
          {/* Active indicator */}
          {activeTab === tab.id && (
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 h-0.5 bg-blue-400 rounded-full"></div>
          )}
        </button>
      ))}
    </div>
  );
}