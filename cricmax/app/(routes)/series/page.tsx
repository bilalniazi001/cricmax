// app/(routes)/series/page.tsx
'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import SeriesCard from '@/components/series/SeriesCard';
import SeriesFilter from '@/components/series/SeriesFilter';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import type { Series } from '@/types/series';

export default function SeriesPage() {
  const [seriesList, setSeriesList] = useState<Series[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [formatFilter, setFormatFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState('all');

  useEffect(() => {
    fetchSeries();
  }, []);

  const fetchSeries = async () => {
    try {
      // Derive series from live/current matches for now (same Cricbuzz source)
      const res = await fetch('/api/cricbuzz/live');
      const data = await res.json();
      const matches = Array.isArray(data) ? data : data?.matches ?? [];
      const bySeries = new Map<string, { name: string; format: string; matchIds: string[]; startDate: string; endDate: string }>();
      const now = new Date();
      for (const m of matches) {
        const id = m.seriesId || m.series || 'unknown';
        const name = m.series || 'Series';
        const format = m.format || 'T20';
        if (!bySeries.has(id)) {
          bySeries.set(id, {
            name,
            format,
            matchIds: [],
            startDate: m.startTime || now.toISOString(),
            endDate: m.startTime || now.toISOString(),
          });
        }
        const s = bySeries.get(id)!;
        s.matchIds.push(m.id);
      }
      const list: Series[] = Array.from(bySeries.entries()).map(([id, s]) => ({
        id,
        name: s.name,
        shortName: s.name.slice(0, 20),
        format: s.format,
        status: 'Ongoing' as const,
        startDate: s.startDate,
        endDate: s.endDate,
        matches: s.matchIds.length,
        completedMatches: 0,
        teams: [],
      }));
      setSeriesList(list);
    } catch (_) {
      setSeriesList([]);
    } finally {
      setLoading(false);
    }
  };

  const filtered = seriesList.filter((s) => {
    if (statusFilter !== 'all' && s.status !== statusFilter) return false;
    if (formatFilter !== 'all' && s.format !== formatFilter) return false;
    if (yearFilter !== 'all') {
      const y = new Date(s.startDate).getFullYear().toString();
      if (y !== yearFilter) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] via-[#0f0f1a] to-[#1a1a2e] text-white">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Cricket Series</h1>
          <p className="text-gray-400 text-lg">Tournaments and series from around the world</p>
        </header>

        <SeriesFilter
          selectedStatus={statusFilter}
          onStatusChange={setStatusFilter}
          selectedFormat={formatFilter}
          onFormatChange={setFormatFilter}
          selectedYear={yearFilter}
          onYearChange={setYearFilter}
        />

        {loading ? (
          <LoadingSpinner message="Loading series..." />
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 bg-gray-900/50 rounded-2xl border border-gray-800">
            <p className="text-gray-400 text-lg">No series match the current filters.</p>
            <p className="text-gray-500 text-sm mt-2">Live series appear when matches are in progress.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((s) => (
              <SeriesCard key={s.id} series={s} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
