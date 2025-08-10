import { NextApiRequest, NextApiResponse } from 'next';
import { verifyJWT } from '../../lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  const token = authHeader.split(' ')[1];

  try {
    const decoded = verifyJWT(token);
    if (decoded.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    // Placeholder for actual admin logic
    res.status(200).json({ message: 'Admin API route is under construction' });
  } catch (error) {
    console.error('Admin API error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}