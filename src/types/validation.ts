/* Validation types */

/**
 * Represents validation error details.
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Represents the structure of validation errors.
 */
export interface ValidationErrors {
  [key: string]: ValidationError[];
}