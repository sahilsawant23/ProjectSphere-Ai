import { createAuthMiddleware, runMiddlewares, sendJson } from '../_lib/security.js';
import { appendAudit, findUserById } from '../_lib/store.js';

const { authenticateUser } = createAuthMiddleware({ findUserById, appendAudit });

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Method Not Allowed' });
  }

  const ok = await runMiddlewares(req, res, [authenticateUser]);
  if (!ok) return;

  return sendJson(res, 200, {
    user: req.user,
    verifiedByServer: true,
  });
}
