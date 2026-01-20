import { useEffect } from 'react';
import { useGetScoreboard } from '@/features/scoreboard/hooks';
import { ScoreboardTable } from '@/components/scoreboard/ScoreboardTable';

export function ScoreboardPage() {
  const { data, isLoading, error, refetch } = useGetScoreboard(50);

  useEffect(() => {
    refetch();
  }, [refetch]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl">Loading scoreboard...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl text-red-600">Failed to load scoreboard</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold mb-6">Scoreboard</h1>
        <ScoreboardTable items={data?.items || []} />
      </div>
    </div>
  );
}
