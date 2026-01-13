import { useMutation, type UseMutationResult } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { ApiRoutes } from '../data/constants/api-routes';
import { api } from '../data/api';
import type { Team } from '../data/models/team';

export interface CreateTeamInput {
  name: string;
  subdomain: string;
}

export default function useCreateTeam(): UseMutationResult<
  Team, // TData
  AxiosError, // TError
  CreateTeamInput // TVariables
> {
  return useMutation<Team, AxiosError, CreateTeamInput>({
    mutationFn: async (data: CreateTeamInput) => {
      const response = await api.post<Team>(ApiRoutes.CREATE_TEAM, data);
      return response.data;
    },
  });
}
