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
    // Placeholder for actual orders logic
    res.status(200).json({ message: 'Orders API route is under construction' });
  } catch (error) {
    console.error('Orders API error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}