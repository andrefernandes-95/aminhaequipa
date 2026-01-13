// src/hooks/useMe.ts
import { useQuery } from '@tanstack/react-query';
import { api } from '../data/api';
import { ApiRoutes } from '../data/constants/api-routes';
import type { User } from '../data/models/user';

export function useMe() {
  return useQuery<User>({
    queryKey: ['me'],
    queryFn: async () => {
      const res = await api.get<User>(ApiRoutes.ME);
      return res.data;
    },
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes cache
  });
}
