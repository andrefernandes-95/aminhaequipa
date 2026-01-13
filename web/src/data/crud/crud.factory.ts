import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../api';

export function createCrudApi<TCreate, TUpdate, TEntity>(basePath: string) {
  return {
    list: async (params?: any): Promise<TEntity[]> => {
      const { data } = await api.get(`${basePath}`, { params });
      return data;
    },
    get: async (id: number): Promise<TEntity> => {
      const { data } = await api.get(`${basePath}/id/${id}`);
      return data;
    },
    create: async (payload: TCreate): Promise<TEntity> => {
      const { data } = await api.post(`${basePath}`, payload);
      return data;
    },
    update: async (id: number, payload: TUpdate): Promise<TEntity> => {
      const { data } = await api.patch(`${basePath}/id/${id}`, payload);
      return data;
    },
    remove: async (id: number): Promise<void> => {
      await api.delete(`${basePath}/id/${id}`);
    },
  };
}

export function createCrudHooks<TCreate, TUpdate, TEntity>(
  key: string,
  api: {
    list: (params?: any) => Promise<TEntity[]>;
    get: (id: number) => Promise<TEntity>;
    create: (payload: TCreate) => Promise<TEntity>;
    update: (id: number, payload: TUpdate) => Promise<TEntity>;
    remove: (id: number) => Promise<void>;
  },
) {
  return {
    useList: (params?: any) =>
      useQuery({
        queryKey: [key, params],
        queryFn: () => api.list(params),
      }),

    useGet: (id?: number) =>
      useQuery({
        queryKey: [key, id],
        queryFn: () => api.get(id!),
        enabled: !!id,
      }),
    useCreate: () => {
      const queryClient = useQueryClient();

      return useMutation({
        mutationFn: api.create,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: [key] }),
      });
    },
    useUpdate: () => {
      const queryClient = useQueryClient();

      return useMutation({
        mutationFn: ({ id, data }: { id: number; data: TUpdate }) => api.update(id, data),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: [key] }),
      });
    },
    useDelete: () => {
      const queryClient = useQueryClient();

      return useMutation({
        mutationFn: api.remove,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: [key] }),
      });
    },
  };
}
