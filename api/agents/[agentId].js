import {
  AGENT_IDS,
  AGENT_PERMISSIONS,
  canRoleRunAgent,
  executeAgentServer,
  getAgentServiceStatus,
} from '../_lib/agents.js';
import { createAuthMiddleware, readJsonBody, runMiddlewares, sendJson } from '../_lib/security.js';
import { appendAudit, findUserById, getAgentRunsForUser, saveAgentRun } from '../_lib/store.js';

const { authenticateUser } = createAuthMiddleware({ findUserById, appendAudit });

export default async function handler(req, res) {
  const passedAuth = await runMiddlewares(req, res, [authenticateUser]);
  if (!passedAuth) return;

  const urlPath = (req.url || '').split('?')[0];
  const agentId = String(req.query?.agentId || urlPath.split('/').filter(Boolean).pop() || '').toLowerCase();

  // Status & Permissions discovery for signed-in user
  if (req.method === 'GET' && agentId === 'status') {
    return sendJson(res, 200, {
      ...getAgentServiceStatus(req.user.role),
      matrix: AGENT_PERMISSIONS,
      historyCount: getAgentRunsForUser(req.user).length,
    });
  }

  // Protected agent run history scoped by user/role
  if (req.method === 'GET' && agentId === 'history') {
    return sendJson(res, 200, {
      runs: getAgentRunsForUser(req.user),
    });
  }

  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method Not Allowed' });
  }

  if (!AGENT_IDS.includes(agentId)) {
    return sendJson(res, 404, { error: `Unknown agent "${agentId}".` });
  }

  // Enforce backend agent permission matrix
  if (!canRoleRunAgent(req.user.role, agentId)) {
    appendAudit({
      actorUserId: req.user.id,
      actorEmail: req.user.email,
      actorRole: req.user.role,
      eventType: 'AGENT_PERMISSION_DENIED',
      resourcePath: `/api/agents/${agentId}`,
      outcome: 'DENIED',
      detail: `Blocked ${req.user.role} from executing agent "${agentId}".`,
    });
    return sendJson(res, 403, {
      error: `403 Forbidden: Role "${req.user.role}" is not permitted to run agent "${agentId}".`,
      code: 'AGENT_FORBIDDEN',
      allowedAgents: AGENT_PERMISSIONS[req.user.role] || [],
    });
  }

  const body = await readJsonBody(req);
  if (body === null) {
    return sendJson(res, 400, { error: 'Invalid JSON request body.' });
  }

  const targetProjectId = body.projectId || req.user.assignedProjectIds[0] || 'proj-ps-ai';

  // Ownership check for Students & Faculty Guides when targeting a specific projectId
  if (
    body.projectId &&
    (req.user.role === 'STUDENT' || req.user.role === 'FACULTY_GUIDE') &&
    !req.user.assignedProjectIds.includes(body.projectId)
  ) {
    appendAudit({
      actorUserId: req.user.id,
      actorEmail: req.user.email,
      actorRole: req.user.role,
      eventType: 'AGENT_PROJECT_OWNERSHIP_DENIED',
      resourcePath: `/api/agents/${agentId}`,
      outcome: 'DENIED',
      detail: `Blocked ${req.user.email} from saving agent output to unauthorized project ${body.projectId}.`,
    });
    return sendJson(res, 403, {
      error: '403 Forbidden: You are not assigned to the specified project.',
      code: 'OWNERSHIP_FORBIDDEN',
    });
  }

  const output = await executeAgentServer({
    agentId,
    user: req.user,
    input: body,
  });

  const savedRun = saveAgentRun({
    agentId,
    userId: req.user.id,
    userEmail: req.user.email,
    userRole: req.user.role,
    projectId: targetProjectId,
    executionMode: output.executionMode,
    inputSummary: body.title || body.topic || body.repoUrl || `${agentId} request`,
    output,
  });

  appendAudit({
    actorUserId: req.user.id,
    actorEmail: req.user.email,
    actorRole: req.user.role,
    eventType: 'AGENT_EXECUTED',
    resourcePath: `/api/agents/${agentId}`,
    outcome: 'SUCCESS',
    detail: `Executed ${agentId} in ${output.executionMode} for project ${targetProjectId}`,
  });

  return sendJson(res, 200, {
    run: savedRun,
    output,
  });
}
