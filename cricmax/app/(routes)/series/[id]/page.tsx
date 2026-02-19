// app/(routes)/series/[id]/page.tsx
'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';

export default function SeriesDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] via-[#0f0f1a] to-[#1a1a2e] text-white">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <button
            type="button"
            onClick={() => router.back()}
            className="text-gray-400 hover:text-white text-sm font-medium"
          >
            ← Back to Series
          </button>
        </div>
        <div className="bg-gray-900/50 rounded-2xl border border-gray-800 p-8 text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Series</h1>
          <p className="text-gray-400 mb-6">Series ID: {id}</p>
          <p className="text-gray-500 text-sm mb-6">
            Full series details and fixtures can be added here.
          </p>
          <Link
            href="/matches/live"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            View Live Matches
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
