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

const MAINTENANCE_MESSAGE =
  'Estamos en mantenimiento en este momento. Por favor intenta nuevamente en unos minutos.';

const TECHNICAL_ERROR_PATTERN =
  /ENOTFOUND|ECONNREFUSED|ECONNRESET|ETIMEDOUT|EAI_AGAIN|tenant\/user|postgres|supabase|pooler|mikro-?orm|database|sqlstate|internal\s*server\s*error/i;

function extractRawBackendMessage(data?: NestErrorBody): string | null {
  if (Array.isArray(data?.message) && data.message.length > 0) {
    return data.message.join(' • ');
  }
  if (typeof data?.message === 'string' && data.message.trim().length > 0) {
    return data.message.trim();
  }
  return null;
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
      return 'El servidor tardó demasiado en responder (puede estar en mantenimiento). Intenta de nuevo.';
    }
    if (!err.response) {
      return 'No se pudo conectar con ClassTrack. Verifica tu conexión o intenta en unos minutos.';
    }

    const status = err.response.status;
    const rawMessage = extractRawBackendMessage(
      err.response.data as NestErrorBody | undefined,
    );

    if (status >= 500 || (rawMessage && TECHNICAL_ERROR_PATTERN.test(rawMessage))) {
      return MAINTENANCE_MESSAGE;
    }
    if (rawMessage) {
      return rawMessage;
    }
  }

  if (err instanceof Error && err.message) {
    if (TECHNICAL_ERROR_PATTERN.test(err.message)) {
      return MAINTENANCE_MESSAGE;
    }
    return err.message;
  }

  return fallback;
}
