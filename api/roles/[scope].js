import { createAuthMiddleware, runMiddlewares, sendJson } from '../_lib/security.js';
import { appendAudit, findUserById, getStore } from '../_lib/store.js';

const { authenticateUser, authorizeRoles } = createAuthMiddleware({ findUserById, appendAudit });

const SCOPE_TO_ROLE = {
  student: 'STUDENT',
  guide: 'FACULTY_GUIDE',
  hod: 'HOD',
  admin: 'ADMIN',
  industry: 'INDUSTRY_PARTNER',
  recruiter: 'RECRUITER',
  examiner: 'EXAMINER',
};

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Method Not Allowed' });
  }

  const urlPath = (req.url || '').split('?')[0];
  const rawScope = req.query?.scope || urlPath.split('/').filter(Boolean).pop() || '';
  const targetRole = SCOPE_TO_ROLE[String(rawScope).toLowerCase()];

  if (!targetRole) {
    return sendJson(res, 404, { error: 'Unknown role scope.' });
  }

  const passed = await runMiddlewares(req, res, [
    authenticateUser,
    authorizeRoles(targetRole),
  ]);
  if (!passed) return;

  const store = getStore();
  const user = req.user;

  // Scope project visibility strictly by server-authenticated role & ownership
  if (targetRole === 'STUDENT') {
    const ownProjects = store.projects.filter(
      (p) => p.teamId === user.teamId || user.assignedProjectIds.includes(p.id)
    );
    return sendJson(res, 200, {
      scope: 'STUDENT',
      authorizedRoute: '/student/dashboard',
      projects: ownProjects,
      notice: 'Showing only student-authorized projects, own team, and authorized milestones.',
    });
  }

  if (targetRole === 'FACULTY_GUIDE') {
    const assignedProjects = store.projects.filter(
      (p) => p.guideId === user.id || user.assignedProjectIds.includes(p.id)
    );
    return sendJson(res, 200, {
      scope: 'FACULTY_GUIDE',
      authorizedRoute: '/guide/dashboard',
      projects: assignedProjects,
      notice: 'Showing only assigned project teams and mentored cohorts.',
    });
  }

  if (targetRole === 'HOD') {
    return sendJson(res, 200, {
      scope: 'HOD',
      authorizedRoute: '/hod/dashboard',
      projects: store.projects,
      notice: 'Department-level CSE monitoring view (without system-wide ADMIN user mutation access).',
    });
  }

  if (targetRole === 'ADMIN') {
    return sendJson(res, 200, {
      scope: 'ADMIN',
      authorizedRoute: '/admin/dashboard',
      projects: store.projects,
      totalUsers: store.users.length,
      auditCount: store.auditLogs.length,
      notice: 'System administrator control view.',
    });
  }

  if (targetRole === 'INDUSTRY_PARTNER') {
    const partnered = store.projects.filter(
      (p) => p.industryPartnerId === user.id || p.isPublicShowcase
    );
    return sendJson(res, 200, {
      scope: 'INDUSTRY_PARTNER',
      authorizedRoute: '/industry/dashboard',
      projects: partnered,
      notice: 'Authorized company collaborations & problem statement portal.',
    });
  }

  if (targetRole === 'RECRUITER') {
    // Recruiter receives ONLY explicitly public showcases — zero private academic records or PRNs
    const publicShowcases = store.projects
      .filter((p) => p.isPublicShowcase)
      .map(({ id, groupCode, title, domain, techStack, repoUrl, status }) => ({
        id,
        groupCode,
        title,
        domain,
        techStack,
        repoUrl,
        status,
      }));
    return sendJson(res, 200, {
      scope: 'RECRUITER',
      authorizedRoute: '/recruiter/dashboard',
      projects: publicShowcases,
      notice: 'Approved public showcases only (private student records withheld).',
    });
  }

  // EXAMINER
  return sendJson(res, 200, {
    scope: 'EXAMINER',
    authorizedRoute: '/examiner/dashboard',
    projects: store.projects,
    readOnly: true,
    notice: 'External Examiner authorized academic review materials & architecture workspace.',
  });
}
