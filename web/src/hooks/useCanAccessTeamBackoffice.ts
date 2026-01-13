import { useQuery } from '@tanstack/react-query';
import { api } from '../data/api';
import { ApiRoutes } from '../data/constants/api-routes';

interface CanAccessBackofficeResponse {
  canAccess: boolean;
}

export function useCanAccessTeamBackoffice(subdomain: string) {
  return useQuery<CanAccessBackofficeResponse>({
    queryKey: ['teams', subdomain, 'canAccessBackoffice'],
    queryFn: async () => {
      const res = await api.get<CanAccessBackofficeResponse>(
        `${ApiRoutes.CAN_ACCESS_BACKOFFICE}/${subdomain}`,
      );
      return res.data;
    },
    enabled: !!subdomain, // prevent request if subdomain is empty
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
