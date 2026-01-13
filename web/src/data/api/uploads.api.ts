import { api } from '../api';

export interface Upload {
  id: number;
  url: string;
  filename: string;
  mimeType: string;
}

export const uploadsApi = {
  upload: async (file: File): Promise<Upload> => {
    const formData = new FormData();
    formData.append('file', file);

    const { data } = await api.post('/uploads', formData);
    return data;
  },

  list: async (): Promise<Upload[]> => {
    const { data } = await api.get('/uploads');
    return data;
  },
};
