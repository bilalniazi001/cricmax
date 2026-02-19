// app/(routes)/news/layout.tsx
import type { Metadata } from 'next';
import NewsNav from '@/components/news/NewsNav';

export const metadata: Metadata = {
  title: 'Cricket News & Updates - CricMax',
  description: 'Latest cricket news, match reports, analysis, and exclusive interviews',
};

export default function NewsLayout({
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
            Cricket <span className="gradient-text">News</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Latest updates, match reports, analysis, and exclusive interviews
          </p>
        </header>

        {/* Navigation */}
        <NewsNav />

        {/* Main Content */}
        <main className="pb-12">
          {children}
        </main>
      </div>
    </div>
  );
}