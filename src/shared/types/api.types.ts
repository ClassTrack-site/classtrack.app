import { AxiosError } from 'axios';

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

interface NestErrorBody {
  message?: string | string[];
  error?: string;
  statusCode?: number;
}

export function getApiErrorStatus(err: unknown): number | undefined {
  if (err instanceof AxiosError) {
    return err.response?.status;
  }
  return undefined;
}

export function getApiErrorMessage(
  err: unknown,
  fallback = 'Ocurrió un error al comunicarse con el servidor.',
): string {
  if (err instanceof AxiosError) {
    if (err.code === 'ECONNABORTED') {
      return 'El servidor tardó demasiado en responder (puede estar despertando). Intenta de nuevo.';
    }
    if (!err.response) {
      return 'No se pudo conectar con el servidor. Verifica tu conexión a internet.';
    }
    const data = err.response?.data as NestErrorBody | undefined;
    if (Array.isArray(data?.message) && data.message.length > 0) {
      return data.message.join(' • ');
    }
    if (typeof data?.message === 'string' && data.message.trim().length > 0) {
      return data.message;
    }
  }
  if (err instanceof Error && err.message) {
    return err.message;
  }
  return fallback;
}
