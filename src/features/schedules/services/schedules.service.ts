import { apiClient } from '@/shared/services/api/apiClient';
import type { PaginatedResponse } from '@/shared/types/api.types';
import type { QueryScheduleParams, ScheduleItem } from '../interfaces/schedules.types';

export const schedulesService = {
  async getSchedules(params?: QueryScheduleParams): Promise<PaginatedResponse<ScheduleItem>> {
    const response = await apiClient.get<PaginatedResponse<ScheduleItem>>('/schedules', {
      params,
    });
    return response.data;
  },
};
