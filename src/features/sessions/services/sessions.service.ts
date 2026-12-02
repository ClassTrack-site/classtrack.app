import { apiClient } from '@/shared/services/api/apiClient';
import type {
  QuerySessionParams,
  SessionItem,
  SessionListResponse,
} from '../interfaces/sessions.types';

export const sessionsService = {
  async getSessions(params?: QuerySessionParams): Promise<SessionListResponse> {
    const response = await apiClient.get<SessionListResponse>('/sessions', { params });
    return response.data;
  },

  async getSessionById(id: string): Promise<SessionItem> {
    const response = await apiClient.get<SessionItem>(`/sessions/${id}`);
    return response.data;
  },
};
