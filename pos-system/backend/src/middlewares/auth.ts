import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: { message: 'Unauthorized' } });
  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET) as any;
    (req as any).user = { id: payload.sub, role: payload.role };
    return next();
  } catch {
    return res.status(401).json({ error: { message: 'Unauthorized' } });
  }
}

export function requireRole(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;
    if (!user) return res.status(401).json({ error: { message: 'Unauthorized' } });
    if (!roles.includes(user.role)) return res.status(403).json({ error: { message: 'Forbidden' } });
    return next();
  };
}


