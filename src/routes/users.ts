import { Router } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';

export const usersRouter = Router();

const users = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' },
];

usersRouter.get('/', (_req, res) => {
  res.json(users);
});

usersRouter.get('/me', (req: AuthenticatedRequest, res) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  return res.json(req.user);
});

