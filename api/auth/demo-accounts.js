import { sendJson } from '../_lib/security.js';
import { getDemoCredentialsPublicList } from '../_lib/store.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Method Not Allowed' });
  }

  // Disabled only if explicitly turned off in hardened production deployments
  if (process.env.DISABLE_EXAM_DEMO === 'true') {
    return sendJson(res, 200, { enabled: false, accounts: [] });
  }

  return sendJson(res, 200, {
    enabled: true,
    notice: 'Stage I Examination Demonstration Credentials (subject to full server-side RBAC).',
    accounts: getDemoCredentialsPublicList(),
  });
}
