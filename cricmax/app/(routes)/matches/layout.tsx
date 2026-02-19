// app/(routes)/matches/layout.tsx
import type { Metadata } from 'next';
import MatchesNav from '@/components/matches/MatchesNav';

export const metadata: Metadata = {
  title: 'Matches - CricMax',
  description: 'Live cricket scores, upcoming matches, and match results',
};

export default function MatchesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] via-[#0f0f1a] to-[#1a1a2e]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <header className="pt-8 pb-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Cricket <span className="gradient-text">Matches</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Live scores, fixtures, and results from all cricket tournaments
          </p>
        </header>

        {/* Navigation */}
        <MatchesNav />

        {/* Main Content */}
        <main className="pb-12">
          {children}
        </main>
      </div>
    </div>
  );
}