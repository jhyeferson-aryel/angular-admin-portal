export interface ValidationErrorItem {
  loc: Array<string | number>;
  msg: string;
  type: string;
}

export interface HTTPValidationError {
  detail: ValidationErrorItem[];
}

export interface NormalizedValidationError {
  status: 422;
  title: 'Validation Error';
  raw: HTTPValidationError | unknown;
  fieldErrors: Record<string, string[]>;
}


