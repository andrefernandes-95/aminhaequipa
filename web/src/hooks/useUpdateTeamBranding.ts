import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../data/api';

export interface UpdateTeamBrandingPayload {
  name: string;
  primaryColor: string;
  description?: string;
}

export function useUpdateTeamBranding(teamId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: UpdateTeamBrandingPayload) => {
      const res = await api.put(`/teams/${teamId}/branding`, payload);
      return res.data;
    },
    onSuccess: () => {
      // Refresh team data everywhere
      queryClient.invalidateQueries({ queryKey: ['team', teamId] });
    },
  });
}
