// app/(routes)/stats/records/page.tsx
import RecordCard from '@/components/stats/RecordCard';
import { getRecords } from '../../../../../lib/api/stats-api';
import { Record } from '../../../../../types/stats';

export default async function RecordsPage() {
  const records = await getRecords();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] to-[#1a1a2e]">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Cricket Records</h1>
          <p className="text-gray-400 text-lg">
            Historic achievements and records in cricket
          </p>
        </div>

        {/* Records Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {records.map((record: Record) => (
            <RecordCard key={record.id} record={record} />
          ))}
        </div>
      </div>
    </div>
  );
}