import { createHash, timingSafeEqual } from 'node:crypto';

/** Authorizes scheduled requests with `Authorization: Bearer <CRON_SECRET>`. */
export function isCronAuthorized(request: Request): boolean {
  const secret = process.env['CRON_SECRET'];
  if (!secret) return false;
  const match = /^Bearer (\S+)$/.exec(request.headers.get('authorization') ?? '');
  const token = match?.[1];
  if (!token) return false;
  const digest = (value: string) => createHash('sha256').update(value, 'utf8').digest();
  return timingSafeEqual(digest(token), digest(secret));
}
