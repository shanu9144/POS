import { Request, Response } from 'express';
import { verifyUser, signAccessToken, issueRefreshToken, rotateRefreshToken, createAudit } from '../services/authService';

export async function login(req: Request, res: Response) {
  const { email, password } = req.body || {};
  const user = await verifyUser(email, password);
  if (!user) return res.status(401).json({ error: { message: 'Invalid credentials' } });
  const accessToken = signAccessToken(user);
  const refreshToken = await issueRefreshToken(user, { ua: req.headers['user-agent'] });
  await createAudit((user as any).id, 'auth.login', { email });
  return res.json({ user: { id: (user as any).id, name: (user as any).name, role: (user as any).role }, accessToken, refreshToken });
}

export async function refresh(req: Request, res: Response) {
  const { refreshToken } = req.body || {};
  if (!refreshToken) return res.status(400).json({ error: { message: 'Missing refresh token' } });
  const rotated = await rotateRefreshToken(refreshToken);
  if (!rotated) return res.status(401).json({ error: { message: 'Invalid refresh token' } });
  return res.json({ user: { id: (rotated.user as any).id, name: (rotated.user as any).name, role: (rotated.user as any).role }, accessToken: rotated.accessToken, refreshToken: rotated.refreshToken });
}

export async function logout(_req: Request, res: Response) {
  // client should discard tokens; server rotation on refresh covers revocation
  return res.status(200).json({ ok: true });
}


