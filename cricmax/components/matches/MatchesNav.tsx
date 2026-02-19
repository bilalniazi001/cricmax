// app/components/matches/MatchesNav.tsx
'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function MatchesNav() {
  const pathname = usePathname();
  
  const navItems = [
    { href: '/matches', label: 'Overview', icon: '📊' },
    { href: '/matches/live', label: 'Live', icon: '🔥' },
    { href: '/matches/upcoming', label: 'Upcoming', icon: '📅' },
    { href: '/matches/results', label: 'Results', icon: '✅' },
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {navItems.map((item) => {
        const isActive = pathname === item.href || 
          (item.href !== '/matches' && pathname?.startsWith(item.href));
        
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
              isActive
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-900/30'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
            }`}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}