import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import userRoutes from './routes/users';
import communicationRoutes from './routes/communications';
import pricingRoutes from './routes/pricing';
import transactionRoutes from './routes/transactions';

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/communications', communicationRoutes);
app.use('/api/pricing', pricingRoutes);
app.use('/api/transactions', transactionRoutes);

export default app;