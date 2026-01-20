import { useQuery } from '@tanstack/react-query';
import { scoreboardApi } from './api';

export function useGetScoreboard(limit: number = 50) {
  return useQuery({
    queryKey: ['scoreboard', limit],
    queryFn: () => scoreboardApi.getScoreboard(limit),
    staleTime: 0,
    refetchOnMount: 'always',
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
}
