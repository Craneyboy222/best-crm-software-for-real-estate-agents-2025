import { NextApiRequest, NextApiResponse } from 'next';
import { verifyJWT } from '../../lib/auth';
import db from '../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  const token = authHeader.split(' ')[1];

  try {
    const decoded = verifyJWT(token);
    if (req.method === 'GET') {
      const users = await db.query('SELECT id, name, email, role FROM Users');
      res.status(200).json(users.rows);
    } else if (req.method === 'POST') {
      const { name, email, role } = req.body;

      // Validate input
      if (!name || !email || !role) {
        return res.status(400).json({ message: 'Name, email, and role are required' });
      }

      const result = await db.query('INSERT INTO Users (name, email, role) VALUES ($1, $2, $3) RETURNING *', [name, email, role]);
      res.status(201).json(result.rows[0]);
    } else {
      res.status(405).json({ message: 'Method not allowed' });
    }
  } catch (error) {
    console.error('Users API error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}