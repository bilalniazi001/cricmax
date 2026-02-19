// app/components/news/NewsNav.tsx
'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function NewsNav() {
  const pathname = usePathname();
  
  const navItems = [
    { href: '/news', label: 'All News', icon: '📰' },
    { href: '/news/categories/match-reports', label: 'Match Reports', icon: '🏏' },
    { href: '/news/categories/analysis', label: 'Analysis', icon: '📊' },
    { href: '/news/categories/interviews', label: 'Interviews', icon: '🎙️' },
    { href: '/news/categories/transfers', label: 'Transfers', icon: '🔄' },
    { href: '/news/categories/ipl', label: 'IPL', icon: '💰' },
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {navItems.map((item) => {
        const isActive = pathname === item.href || 
          (item.href !== '/news' && pathname?.startsWith(item.href));
        
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all duration-300 ${
              isActive
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-900/30'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}