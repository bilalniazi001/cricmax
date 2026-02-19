// app/components/common/Footer.tsx
import Link from 'next/link';

interface FooterLink {
  label: string;
  href: string;
  icon?: string;
}

export default function Footer() {
  const footerLinks: { [key: string]: FooterLink[] } = {
    'CricMax': [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Careers', href: '/careers' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
    'Matches': [
      { label: 'Live Scores', href: '/matches/live' },
      { label: 'Upcoming', href: '/matches/upcoming' },
      { label: 'Results', href: '/matches/results' },
      { label: 'Series', href: '/series' },
      { label: 'Points Table', href: '/series/points-table' },
    ],
    'Stats': [
      { label: 'Player Rankings', href: '/stats/players' },
      { label: 'Team Rankings', href: '/stats/teams' },
      { label: 'Records', href: '/stats/records' },
      { label: 'Head to Head', href: '/stats/head-to-head' },
      { label: 'Player Comparison', href: '/stats/compare' },
    ],
    'Follow Us': [
      { label: 'Twitter', href: 'https://twitter.com/cricmax', icon: '🐦' },
      { label: 'Facebook', href: 'https://facebook.com/cricmax', icon: '📘' },
      { label: 'Instagram', href: 'https://instagram.com/cricmax', icon: '📸' },
      { label: 'YouTube', href: 'https://youtube.com/cricmax', icon: '🎥' },
      { label: 'Telegram', href: 'https://t.me/cricmax', icon: '📱' },
    ],
  };

  return (
    <footer className="bg-gradient-to-t from-[#0a0a0f] to-[#1a1a2e] border-t border-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                <span className="text-white font-bold text-2xl">C</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Cric<span className="text-blue-400">Max</span></h2>
                <p className="text-gray-400">World's Premier Cricket Platform</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              Bringing you live cricket scores, news, statistics, and video highlights 
              from all major cricket tournaments around the world.
            </p>
            <div className="flex gap-4">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Download App
              </button>
              <button className="px-6 py-2 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors">
                Subscribe
              </button>
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-lg font-semibold text-white mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                    >
                      {link.icon && <span>{link.icon}</span>}
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-gray-800"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} CricMax. All rights reserved.
          </div>
          
          <div className="flex items-center gap-6">
            <span className="text-gray-400 text-sm">Official Partners:</span>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded bg-gray-800 flex items-center justify-center">
                <span className="text-gray-400 text-xs">ICC</span>
              </div>
              <div className="w-8 h-8 rounded bg-gray-800 flex items-center justify-center">
                <span className="text-gray-400 text-xs">IPL</span>
              </div>
              <div className="w-8 h-8 rounded bg-gray-800 flex items-center justify-center">
                <span className="text-gray-400 text-xs">ESPN</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}