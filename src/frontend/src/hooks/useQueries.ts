import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Severity, ExternalBlob, type PotholeReport } from '../backend';
import type { Principal } from '@icp-sdk/core/principal';

export function useGetReports() {
  const { actor, isFetching } = useActor();

  return useQuery<PotholeReport[]>({
    queryKey: ['reports'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getReports();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetLeaderboard() {
  const { actor, isFetching } = useActor();

  return useQuery<Array<[Principal, bigint]>>({
    queryKey: ['leaderboard'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLeaderBoard();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useReportIssue() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      location,
      severity,
      photo,
    }: {
      location: string;
      severity: Severity;
      photo: ExternalBlob | null;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.reportIssue(location, severity, photo);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
      queryClient.invalidateQueries({ queryKey: ['leaderboard'] });
    },
  });
}
