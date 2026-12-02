import { apiClient } from '@/shared/services/api/apiClient';
import type { LoginRequestDto, LoginResponseDto } from '@/shared/types/auth.types';

export interface ActivatePayload {
  token: string;
  password: string;
}

export interface ResetPasswordPayload {
  email: string;
  code: string;
  newPassword: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export const authService = {
  async login(payload: LoginRequestDto): Promise<LoginResponseDto> {
    const response = await apiClient.post<LoginResponseDto>('/auth/mobile/login', payload);
    return response.data;
  },

  async activate(payload: ActivatePayload): Promise<{ message: string }> {
    const response = await apiClient.post<{ message: string }>('/auth/activate', payload);
    return response.data;
  },

  async forgotPassword(email: string): Promise<{ message: string }> {
    const response = await apiClient.post<{ message: string }>('/auth/forgot-password', { email });
    return response.data;
  },

  async resetPassword(payload: ResetPasswordPayload): Promise<{ message: string }> {
    const response = await apiClient.post<{ message: string }>('/auth/reset-password', payload);
    return response.data;
  },

  async changePassword(payload: ChangePasswordPayload): Promise<{ message: string }> {
    const response = await apiClient.patch<{ message: string }>('/auth/change-password', payload);
    return response.data;
  },

  async logout(refreshToken?: string | null): Promise<void> {
    await apiClient.post('/auth/logout', refreshToken ? { refreshToken } : {});
  },
};
