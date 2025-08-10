import { Pool } from 'pg';

export const pool = new Pool({
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export const optimizeQueries = async () => {
  await pool.query('CREATE INDEX IF NOT EXISTS idx_user_id ON Communications(userId);');
  await pool.query('CREATE INDEX IF NOT EXISTS idx_service_type ON Pricing(serviceType);');
};

export const getCDNConfig = () => ({
  enabled: true,
  baseUrl: 'https://cdn.example.com',
  cacheControl: 'max-age=31536000',
});

export const frontendOptimization = () => ({
  codeSplitting: true,
  lazyLoading: true,
});