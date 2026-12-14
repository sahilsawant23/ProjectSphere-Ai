import { createAuthMiddleware, runMiddlewares, sendJson } from '../_lib/security.js';
import { appendAudit, findUserById, getStore } from '../_lib/store.js';

const { authenticateUser, authorizeRoles, verifyResourceOwnership } = createAuthMiddleware({
  findUserById,
  appendAudit,
});

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Method Not Allowed' });
  }

  const urlPath = (req.url || '').split('?')[0];
  const projectId = String(req.query?.projectId || urlPath.split('/').filter(Boolean).pop() || '');
  const project = getStore().projects.find((p) => p.id === projectId);

  if (!project) {
    return sendJson(res, 404, { error: 'Project not found.' });
  }

  const ok = await runMiddlewares(req, res, [
    authenticateUser,
    authorizeRoles('STUDENT', 'FACULTY_GUIDE', 'HOD', 'ADMIN', 'EXAMINER', 'INDUSTRY_PARTNER'),
    verifyResourceOwnership((user) => {
      if (user.role === 'ADMIN' || user.role === 'HOD' || user.role === 'EXAMINER') return true;
      if (user.role === 'STUDENT') {
        return project.teamId === user.teamId || user.assignedProjectIds.includes(project.id);
      }
      if (user.role === 'FACULTY_GUIDE') {
        return project.guideId === user.id || user.assignedProjectIds.includes(project.id);
      }
      if (user.role === 'INDUSTRY_PARTNER') {
        return project.industryPartnerId === user.id || project.isPublicShowcase;
      }
      return false;
    }),
  ]);
  if (!ok) return;

  return sendJson(res, 200, { project });
}
