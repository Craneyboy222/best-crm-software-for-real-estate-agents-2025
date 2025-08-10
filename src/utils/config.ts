/* Configuration */

/**
 * Configuration for the application.
 */
export const CONFIG = {
  API_BASE_URL: process.env.API_BASE_URL || 'https://api.example.com',
  JWT_SECRET: process.env.JWT_SECRET || 'default_secret',
  AWS_REGION: process.env.AWS_REGION || 'us-east-1',
  LOG_LEVEL: process.env.LOG_LEVEL || 'info'
};

/**
 * Retrieves a configuration value.
 * @param key - The configuration key.
 * @returns The configuration value.
 */
export function getConfigValue(key: keyof typeof CONFIG): string {
  return CONFIG[key];
}