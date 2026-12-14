import { createAuthMiddleware, ROLES, runMiddlewares, sendJson } from '../_lib/security.js';
import {
  adminProvisionUser,
  adminUpdateUser,
  appendAudit,
  findUserById,
  getStore,
  toPublicUser,
} from '../_lib/store.js';

const { authenticateUser, authorizeRoles, validateRequest } = createAuthMiddleware({
  findUserById,
  appendAudit,
});

export default async function handler(req, res) {
  const authorized = await runMiddlewares(req, res, [
    authenticateUser,
    authorizeRoles('ADMIN'),
  ]);
  if (!authorized) return;

  if (req.method === 'GET') {
    const store = getStore();
    return sendJson(res, 200, {
      users: store.users.map(toPublicUser),
    });
  }

  if (req.method === 'POST') {
    const valid = await runMiddlewares(req, res, [
      validateRequest((body) => {
        if (!body.name || typeof body.name !== 'string') return 'Full name is required.';
        if (!body.email || typeof body.email !== 'string') return 'Email is required.';
        if (!body.role || !ROLES.includes(body.role)) return 'Valid RBAC role is required.';
        if (!body.password || String(body.password).length < 6) return 'Password (min 6 chars) is required.';
        return null;
      }),
    ]);
    if (!valid) return;

    const result = adminProvisionUser(req.validatedBody);
    if (result.error) return sendJson(res, 409, { error: result.error });

    const created = toPublicUser(result.user);
    appendAudit({
      actorUserId: req.user.id,
      actorEmail: req.user.email,
      actorRole: req.user.role,
      eventType: 'ADMIN_USER_PROVISIONED',
      resourcePath: '/api/admin/users',
      outcome: 'SUCCESS',
      detail: `Admin provisioned ${created.email} with role ${created.role}`,
    });

    return sendJson(res, 201, { user: created });
  }

  if (req.method === 'PATCH') {
    const valid = await runMiddlewares(req, res, [
      validateRequest((body) => {
        if (!body.userId) return 'Target userId is required.';
        if (body.role && !ROLES.includes(body.role)) return 'Invalid role specified.';
        if (body.status && !['ACTIVE', 'SUSPENDED'].includes(body.status)) return 'Invalid account status.';
        return null;
      }),
    ]);
    if (!valid) return;

    const result = adminUpdateUser(req.validatedBody.userId, req.validatedBody);
    if (result.error) return sendJson(res, 404, { error: result.error });

    const updated = toPublicUser(result.user);
    appendAudit({
      actorUserId: req.user.id,
      actorEmail: req.user.email,
      actorRole: req.user.role,
      eventType: 'ADMIN_ROLE_OR_STATUS_CHANGED',
      resourcePath: '/api/admin/users',
      outcome: 'SUCCESS',
      detail: `Updated ${updated.email} -> role=${updated.role}, status=${updated.status}`,
    });

    return sendJson(res, 200, { user: updated });
  }

  return sendJson(res, 405, { error: 'Method Not Allowed' });
}
