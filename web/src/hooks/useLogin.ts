// src/hooks/useLogin.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../data/api';
import { ApiRoutes } from '../data/constants/api-routes';
import type { AxiosError } from 'axios';
import { useNavigate } from 'react-router-dom';
import { AppRoutes } from '../data/constants/app-routes';

interface LoginInput {
  email: string;
  password: string;
}

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: number;
    name: string;
    email: string;
    emailVerified: boolean;
  };
}

export function useLogin() {
  const queryClient = useQueryClient();

  const navigate = useNavigate();

  return useMutation<LoginResponse, AxiosError, LoginInput>({
    mutationFn: async (data: LoginInput) => {
      const res = await api.post<LoginResponse>(ApiRoutes.LOGIN, data);
      return res.data;
    },
    onSuccess: (data) => {
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      queryClient.invalidateQueries({ queryKey: ['me'] });
      navigate(AppRoutes.MyAccount);
    },
  });
}
