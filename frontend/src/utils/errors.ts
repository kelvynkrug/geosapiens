import { AxiosError } from 'axios';
import { ApiErrorResponse } from '../types/asset';

export function extractFieldErrors(error: unknown): Record<string, string> | null {
  if (error instanceof AxiosError && error.response?.data) {
    const apiError = error.response.data as ApiErrorResponse;
    return apiError.fieldErrors ?? null;
  }
  return null;
}

export function extractErrorMessage(error: unknown): string {
  if (error instanceof AxiosError && error.response?.data) {
    const apiError = error.response.data as ApiErrorResponse;
    return apiError.message;
  }
  return 'Erro inesperado. Tente novamente.';
}
