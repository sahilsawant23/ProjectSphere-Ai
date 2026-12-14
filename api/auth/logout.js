import { clearSessionCookie, parseCookies, sendJson, verifyAuthToken } from '../_lib/security.js';
import { appendAudit } from '../_lib/store.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method Not Allowed' });
  }

  const cookies = parseCookies(req.headers?.cookie || '');
  const authHeader = req.headers?.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : cookies.ps_session;
  const claims = verifyAuthToken(token);

  if (claims) {
    appendAudit({
      actorUserId: claims.sub,
      actorEmail: claims.email,
      actorRole: claims.role,
      eventType: 'LOGOUT',
      resourcePath: '/api/auth/logout',
      outcome: 'SUCCESS',
      detail: 'Server session cookie cleared on logout.',
    });
  }

  clearSessionCookie(res);
  return sendJson(res, 200, { ok: true });
}
