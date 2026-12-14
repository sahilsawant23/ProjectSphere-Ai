import { createAuthMiddleware, readJsonBody, sendJson, setSessionCookie, signAuthToken, verifyPassword } from '../_lib/security.js';
import { appendAudit, findUserByEmail, findUserById, toPublicUser } from '../_lib/store.js';

const { validateRequest } = createAuthMiddleware({ findUserById, appendAudit });

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method Not Allowed' });
  }

  const validator = validateRequest((body) => {
    if (!body.email || typeof body.email !== 'string') return 'Valid email is required.';
    if (!body.password || typeof body.password !== 'string') return 'Password is required.';
    return null;
  });

  let valid = false;
  await validator(req, res, () => {
    valid = true;
  });
  if (!valid) return;

  const { email, password } = req.validatedBody;
  const userRecord = findUserByEmail(email);

  if (!userRecord || !verifyPassword(password, userRecord.passwordHash)) {
    appendAudit({
      actorUserId: userRecord?.id || null,
      actorEmail: String(email).trim().toLowerCase(),
      actorRole: userRecord?.role || 'ANONYMOUS',
      eventType: 'LOGIN_FAILED',
      resourcePath: '/api/auth/login',
      outcome: 'DENIED',
      detail: 'Invalid email or password rejected by scrypt verifier.',
    });
    return sendJson(res, 401, { error: 'Invalid email or password.', code: 'INVALID_CREDENTIALS' });
  }

  if (userRecord.status === 'SUSPENDED') {
    return sendJson(res, 403, { error: 'Account is suspended. Contact an administrator.', code: 'ACCOUNT_SUSPENDED' });
  }

  // Always derive role authoritatively from server user record (never from client body)
  const publicUser = toPublicUser(userRecord);
  const token = signAuthToken(publicUser);
  setSessionCookie(res, token);

  appendAudit({
    actorUserId: publicUser.id,
    actorEmail: publicUser.email,
    actorRole: publicUser.role,
    eventType: 'LOGIN_SUCCESS',
    resourcePath: '/api/auth/login',
    outcome: 'SUCCESS',
    detail: `Authenticated via POST /api/auth/login as ${publicUser.role}`,
  });

  return sendJson(res, 200, {
    user: publicUser,
    token,
  });
}
