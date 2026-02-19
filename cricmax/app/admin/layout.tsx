// app/admin/layout.tsx
import Link from 'next/link';

export const metadata = {
  title: 'CricMax Admin Panel',
  description: 'Manage cricket matches, teams, and live scores',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-screen w-64 bg-[#1a1a2e] border-r border-gray-700 p-6">
        <Link href="/admin" className="flex items-center gap-3 mb-12">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">C</span>
          </div>
          <span className="text-xl font-bold text-white">CricMax Admin</span>
        </Link>

        <nav className="space-y-2">
          <Link
            href="/admin"
            className="block px-4 py-3 text-gray-300 hover:bg-blue-600/20 hover:text-blue-400 rounded-lg transition"
          >
            Dashboard
          </Link>
          <Link
            href="/admin/matches"
            className="block px-4 py-3 text-gray-300 hover:bg-blue-600/20 hover:text-blue-400 rounded-lg transition"
          >
            Matches
          </Link>
          <Link
            href="/admin/teams"
            className="block px-4 py-3 text-gray-300 hover:bg-blue-600/20 hover:text-blue-400 rounded-lg transition"
          >
            Teams
          </Link>
          <Link
            href="/admin/squads"
            className="block px-4 py-3 text-gray-300 hover:bg-blue-600/20 hover:text-blue-400 rounded-lg transition"
          >
            Squads
          </Link>
          <div className="pt-2 pb-1">
            <span className="px-4 text-gray-500 text-sm font-medium">Stats</span>
            <Link
              href="/admin/stats/teams"
              className="block px-4 py-2 mt-1 text-gray-300 hover:bg-blue-600/20 hover:text-blue-400 rounded-lg transition"
            >
              Teams
            </Link>
            <Link
              href="/admin/stats/players"
              className="block px-4 py-2 text-gray-300 hover:bg-blue-600/20 hover:text-blue-400 rounded-lg transition"
            >
              Players
            </Link>
          </div>
          <Link
            href="/"
            className="block px-4 py-3 text-gray-300 hover:bg-blue-600/20 hover:text-blue-400 rounded-lg transition"
          >
            Back to Site
          </Link>
        </nav>
      </div>

      {/* Main Content */}
      <main className="ml-64 p-8">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
