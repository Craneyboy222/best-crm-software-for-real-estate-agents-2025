/* Analytics utilities */

import { logEvent } from 'analytics-lib'; // Placeholder for actual analytics library

/**
 * Logs an event to the analytics service.
 * @param eventName - The name of the event.
 * @param eventData - Data associated with the event.
 */
export function logAnalyticsEvent(eventName: string, eventData: Record<string, unknown>): void {
  try {
    logEvent(eventName, eventData);
  } catch (error) {
    console.error('Failed to log analytics event:', error);
  }
}

/**
 * Tracks user interaction with a specific feature.
 * @param featureName - The name of the feature.
 * @param userId - The ID of the user.
 */
export function trackFeatureUsage(featureName: string, userId: string): void {
  logAnalyticsEvent('FeatureUsage', { featureName, userId });
}