/* Authentication types */

/**
 * Represents the payload of a JWT token.
 */
export interface JWTPayload {
  userId: number;
  email: string;
  role: UserRole;
  exp: number;
}

/**
 * Represents the structure of authentication response.
 */
export interface AuthResponse {
  token: string;
  user: User;
}