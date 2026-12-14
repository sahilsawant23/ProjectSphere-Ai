import { createAuthMiddleware, runMiddlewares, sendJson } from '../_lib/security.js';
import { appendAudit, findUserById, getStore } from '../_lib/store.js';

const { authenticateUser, authorizeRoles } = createAuthMiddleware({
  findUserById,
  appendAudit,
});

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Method Not Allowed' });
  }

  const authorized = await runMiddlewares(req, res, [
    authenticateUser,
    authorizeRoles('ADMIN', 'EXAMINER'),
  ]);
  if (!authorized) return;

  return sendJson(res, 200, {
    logs: getStore().auditLogs,
  });
}
