/* Common types */

/**
 * Represents pagination information.
 */
export interface Pagination {
  page: number;
  size: number;
  totalPages: number;
  totalRecords: number;
}

/**
 * Represents sorting information.
 */
export interface Sorting {
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}