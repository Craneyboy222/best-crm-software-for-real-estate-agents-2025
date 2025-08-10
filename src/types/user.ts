/* User types */

/**
 * Represents a user in the system.
 */
export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'sales' | 'service';
}

/**
 * Type for user roles.
 */
export type UserRole = 'admin' | 'sales' | 'service';