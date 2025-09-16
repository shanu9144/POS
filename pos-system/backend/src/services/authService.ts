import bcrypt from 'bcryptjs';
import jwt, { Secret, SignOptions, JwtPayload } from 'jsonwebtoken';
import { env } from '../config/env';
import { RefreshToken, User, AuditLog } from '../models';
import { randomUUID, createHash } from 'crypto';

export async function verifyUser(email: string, password: string) {
  const user = await User.findOne({ where: { email } });
  if (!user) return null;
  const ok = await bcrypt.compare(password, (user as any).password_hash);
  if (!ok) return null;
  return user;
}

export function signAccessToken(user: any) {
  const payload: JwtPayload = { sub: user.id, role: user.role } as any;
  const options: SignOptions = { expiresIn: env.JWT_ACCESS_TTL as unknown as number } as any;
  return jwt.sign(payload, env.JWT_ACCESS_SECRET as Secret, options);
}

export async function issueRefreshToken(user: any, meta?: any) {
  const token = randomUUID() + '.' + randomUUID();
  const tokenHash = createHash('sha256').update(token).digest('hex');
  const expiresAt = new Date(Date.now() + parseDuration(env.JWT_REFRESH_TTL));
  await RefreshToken.create({ user_id: user.id, token_hash: tokenHash, expires_at: expiresAt, meta });
  return token;
}

export async function rotateRefreshToken(oldToken: string) {
  const oldHash = createHash('sha256').update(oldToken).digest('hex');
  const rec: any = await RefreshToken.findOne({ where: { token_hash: oldHash, revoked_at: null } });
  if (!rec) return null;
  if (new Date(rec.expires_at) < new Date()) return null;
  rec.revoked_at = new Date();
  await rec.save();
  const user = await User.findByPk(rec.user_id);
  if (!user) return null;
  const newToken = await issueRefreshToken(user);
  const accessToken = signAccessToken(user);
  return { user, accessToken, refreshToken: newToken };
}

export async function createAudit(actorId: number, action: string, detail?: any) {
  await AuditLog.create({ actor_id: actorId, action_type: action, detail });
}

function parseDuration(s: string): number {
  // supports Xm, Xh, Xd
  const m = s.match(/^(\d+)([mhd])$/);
  if (!m) return 0;
  const n = Number(m[1]);
  const u = m[2];
  if (u === 'm') return n * 60 * 1000;
  if (u === 'h') return n * 60 * 60 * 1000;
  if (u === 'd') return n * 24 * 60 * 60 * 1000;
  return 0;
}


