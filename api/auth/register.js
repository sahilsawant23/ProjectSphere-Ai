import { createAuthMiddleware, sendJson, setSessionCookie, signAuthToken } from '../_lib/security.js';
import { appendAudit, createStudentUser, findUserById, toPublicUser } from '../_lib/store.js';

const { validateRequest } = createAuthMiddleware({ findUserById, appendAudit });

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method Not Allowed' });
  }

  const validator = validateRequest((body) => {
    if (!body.name || typeof body.name !== 'string' || body.name.trim().length < 2) {
      return 'Full name (at least 2 characters) is required.';
    }
    if (!body.email || typeof body.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())) {
      return 'A valid institutional or academic email address is required.';
    }
    if (!body.password || typeof body.password !== 'string' || body.password.length < 6) {
      return 'Password must be at least 6 characters long.';
    }
    return null;
  });

  let valid = false;
  await validator(req, res, () => {
    valid = true;
  });
  if (!valid) return;

  const { name, email, password, prn, department, role: attemptedRole } = req.validatedBody;

  // Detect & log any attempted privilege escalation via public registration payload
  if (attemptedRole && String(attemptedRole).toUpperCase() !== 'STUDENT') {
    appendAudit({
      actorUserId: null,
      actorEmail: String(email).trim().toLowerCase(),
      actorRole: 'ANONYMOUS',
      eventType: 'PRIVILEGE_ESCALATION_BLOCKED',
      resourcePath: '/api/auth/register',
      outcome: 'DENIED',
      detail: `Public signup attempted to specify privileged role "${attemptedRole}"; blocked or forced to STUDENT.`,
    });
    return sendJson(res, 403, {
      error: '403 Forbidden: Public registration only permits STUDENT accounts. Institutional roles must be provisioned by an Administrator.',
      code: 'PRIVILEGED_SIGNUP_FORBIDDEN',
    });
  }

  const result = createStudentUser({ name, email, password, prn, department });
  if (result.error) {
    return sendJson(res, 409, { error: result.error, code: 'EMAIL_EXISTS' });
  }

  const publicUser = toPublicUser(result.user);
  const token = signAuthToken(publicUser);
  setSessionCookie(res, token);

  appendAudit({
    actorUserId: publicUser.id,
    actorEmail: publicUser.email,
    actorRole: 'STUDENT',
    eventType: 'STUDENT_REGISTERED',
    resourcePath: '/api/auth/register',
    outcome: 'SUCCESS',
    detail: `New STUDENT account registered cleanly for ${publicUser.email}`,
  });

  return sendJson(res, 201, {
    user: publicUser,
    token,
  });
}
