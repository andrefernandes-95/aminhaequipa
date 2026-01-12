// src/hooks/useLogin.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../data/api';
import { ApiRoutes } from '../data/constants/api-routes';
import type { AxiosError } from 'axios';

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation<void, AxiosError, void>({
    mutationFn: async () => {
      const refreshToken = localStorage.getItem('refreshToken');
      await api.post(ApiRoutes.LOGOUT, { refreshToken });
    },
    onSuccess: () => {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      queryClient.removeQueries({ queryKey: ['me'] });
    },
  });
}
