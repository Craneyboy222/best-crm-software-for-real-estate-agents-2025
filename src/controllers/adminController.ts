import { Request, Response } from 'express';
import { AdminService } from '../services/adminService';
import { logger } from '../utils/logger';

const adminService = new AdminService();

export const getAdminDashboard = async (req: Request, res: Response) => {
  try {
    const dashboardData = await adminService.getDashboardData();
    res.status(200).json(dashboardData);
  } catch (error) {
    logger.error('Error retrieving admin dashboard:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};