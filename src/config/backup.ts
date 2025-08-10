/* Backup configuration */
export const BACKUP_CONFIG = {
    frequency: 'daily', // Options: 'daily', 'weekly', 'monthly'
    retentionPeriod: 30, // Number of days to retain backups
    storageLocation: 's3://enterprise-app-backups/', // AWS S3 bucket
    encryption: true, // Enable encryption for backups
    notificationEmail: 'admin@enterpriseapp.com' // Email notifications for backup status
};