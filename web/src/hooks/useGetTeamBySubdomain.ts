// src/hooks/useMe.ts
import { useQuery } from '@tanstack/react-query';
import { api } from '../data/api';
import { ApiRoutes } from '../data/constants/api-routes';
import type { Team } from '../data/models/team';

export function useGetTeamBySubdomain(subdomain: string) {
  return useQuery<Team>({
    queryKey: ['teams', subdomain],
    queryFn: async () => {
      const res = await api.get<Team>(`${ApiRoutes.GET_TEAM}/${subdomain}`);
      return res.data;
    },
    enabled: !!subdomain, // 👈 prevents request if empty
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
}
