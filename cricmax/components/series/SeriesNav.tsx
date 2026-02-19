// app/components/series/SeriesNav.tsx
'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

interface SeriesNavProps {
  seriesId: string;
}

export default function SeriesNav({ seriesId }: SeriesNavProps) {
  const pathname = usePathname();
  
  const navItems = [
    { href: `/series/${seriesId}`, label: 'Overview', icon: '📊' },
    { href: `/series/${seriesId}/fixtures`, label: 'Fixtures', icon: '📅' },
    { href: `/series/${seriesId}/standings`, label: 'Standings', icon: '🏆' },
    { href: `/series/${seriesId}/stats`, label: 'Stats', icon: '📈' },
    { href: `/series/${seriesId}/squads`, label: 'Squads', icon: '👥' },
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`
              flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all duration-300
              ${isActive
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-900/30'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
              }
            `}
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
            
            {isActive && (
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 h-0.5 bg-blue-400 rounded-full"></div>
            )}
          </Link>
        );
      })}
    </div>
  );
}