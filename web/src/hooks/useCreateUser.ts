import { useMutation, type UseMutationResult } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { ApiRoutes } from '../data/constants/api-routes';
import { api } from '../data/api';
import type { User } from '../data/models/user';

export interface CreateUserInput {
  username: string;
  email: string;
  password: string;
}

export default function useCreateUser(): UseMutationResult<
  User, // TData
  AxiosError, // TError
  CreateUserInput // TVariables
> {
  return useMutation<User, AxiosError, CreateUserInput>({
    mutationFn: async (data: CreateUserInput) => {
      const response = await api.post<User>(ApiRoutes.CREATE_USER, data);
      return response.data;
    },
  });
}
