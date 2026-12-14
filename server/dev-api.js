import http from 'node:http';
import healthHandler from '../api/health.js';
import loginHandler from '../api/auth/login.js';
import registerHandler from '../api/auth/register.js';
import meHandler from '../api/auth/me.js';
import logoutHandler from '../api/auth/logout.js';
import demoAccountsHandler from '../api/auth/demo-accounts.js';
import roleScopeHandler from '../api/roles/[scope].js';
import adminUsersHandler from '../api/admin/users.js';
import adminAuditHandler from '../api/admin/audit.js';
import agentHandler from '../api/agents/[agentId].js';
import projectHandler from '../api/projects/[projectId].js';

export function routeApiRequest(req, res) {
  const path = (req.url || '/').split('?')[0];
  req.query = {};

  if (path === '/api/health') return healthHandler(req, res);
  if (path === '/api/auth/login') return loginHandler(req, res);
  if (path === '/api/auth/register') return registerHandler(req, res);
  if (path === '/api/auth/me') return meHandler(req, res);
  if (path === '/api/auth/logout') return logoutHandler(req, res);
  if (path === '/api/auth/demo-accounts') return demoAccountsHandler(req, res);
  if (path === '/api/admin/users') return adminUsersHandler(req, res);
  if (path === '/api/admin/audit') return adminAuditHandler(req, res);

  if (path.startsWith('/api/roles/')) {
    req.query.scope = path.slice('/api/roles/'.length);
    return roleScopeHandler(req, res);
  }
  if (path.startsWith('/api/agents/')) {
    req.query.agentId = path.slice('/api/agents/'.length);
    return agentHandler(req, res);
  }
  if (path.startsWith('/api/projects/')) {
    req.query.projectId = path.slice('/api/projects/'.length);
    return projectHandler(req, res);
  }

  res.statusCode = 404;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify({ error: 'API route not found.' }));
}

export function createApiServer() {
  return http.createServer((req, res) => {
    Promise.resolve(routeApiRequest(req, res)).catch((err) => {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Internal Server Error', detail: String(err?.message || err) }));
    });
  });
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('dev-api.js')) {
  const port = Number(process.env.API_PORT || 3001);
  const server = createApiServer();
  server.listen(port, '127.0.0.1', () => {
    console.log(`ProjectSphere API server listening on http://127.0.0.1:${port}`);
  });
}
