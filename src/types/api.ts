/* API types */

/**
 * Represents a generic API response.
 */
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

/**
 * Represents API error response.
 */
export interface ApiError {
  code: number;
  message: string;
}