/* Event configuration */
export const EVENT_CONFIG = {
    maxListeners: 10, // Maximum number of event listeners
    logEvents: true, // Log all emitted events for auditing
    notificationEvents: ['userSignup', 'transactionComplete', 'pricingUpdate'], // Events that trigger notifications
    retryOnFailure: true, // Retry event emission if it fails
    retryLimit: 3 // Maximum number of retries for failed events
};