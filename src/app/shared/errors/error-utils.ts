import { HTTPValidationError, NormalizedValidationError } from './http-validation-error.model';

export function normalizeValidationError(payload: unknown): NormalizedValidationError | null {
  const candidate = payload as Partial<HTTPValidationError> | undefined;
  if (!candidate || !Array.isArray(candidate.detail)) {
    return null;
  }

  const fieldErrors: Record<string, string[]> = {};
  for (const item of candidate.detail) {
    if (!item || !Array.isArray(item.loc) || typeof item.msg !== 'string') {
      continue;
    }
    const field = item.loc.join('.');
    fieldErrors[field] ??= [];
    fieldErrors[field].push(item.msg);
  }

  return {
    status: 422,
    title: 'Validation Error',
    raw: payload as HTTPValidationError,
    fieldErrors,
  };
}


