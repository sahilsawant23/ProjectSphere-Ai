import test from 'node:test';
import assert from 'node:assert/strict';
import { createApiServer } from '../server/dev-api.js';

let server;
let baseUrl;

test.before(async () => {
  server = createApiServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${addr.port}`;
});

test.after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

async function api(path, { method = 'GET', token, body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  return { status: res.status, data };
}

test('Unauthenticated requests to protected routes return 401', async () => {
  for (const path of ['/api/auth/me', '/api/roles/student', '/api/admin/users', '/api/agents/status']) {
    const res = await api(path);
    assert.equal(res.status, 401, `Expected 401 for ${path}`);
  }
});

test('Public registration rejects privileged role escalation attempts with 403 and creates only STUDENT', async () => {
  const esc = await api('/api/auth/register', {
    method: 'POST',
    body: {
      name: 'Mallory Hacker',
      email: 'mallory@test.edu',
      password: 'Password@123',
      role: 'ADMIN',
    },
  });
  assert.equal(esc.status, 403);
  assert.equal(esc.data.code, 'PRIVILEGED_SIGNUP_FORBIDDEN');

  const okStu = await api('/api/auth/register', {
    method: 'POST',
    body: {
      name: 'Verified Student',
      email: `student_${Date.now()}@sandipuniversity.edu.in`,
      password: 'Password@123',
    },
  });
  assert.equal(okStu.status, 201);
  assert.equal(okStu.data.user.role, 'STUDENT');
});

test('Student authentication, strict 403 blocks on Guide/HOD/Admin/Examiner, and resource ownership', async () => {
  const login = await api('/api/auth/login', {
    method: 'POST',
    body: { email: 'student@projectsphere.demo', password: process.env.DEMO_PASSWORD_STUDENT || 'DemoStudent@2026' },
  });
  assert.equal(login.status, 200);
  assert.equal(login.data.user.role, 'STUDENT');
  const token = login.data.token;

  // Student can read student dashboard scope
  const ownDash = await api('/api/roles/student', { token });
  assert.equal(ownDash.status, 200);
  assert.equal(ownDash.data.projects.length, 1);
  assert.equal(ownDash.data.projects[0].id, 'proj-ps-ai');

  // Direct unauthorized API calls return 403
  for (const forbidden of ['/api/roles/guide', '/api/roles/hod', '/api/roles/admin', '/api/roles/examiner', '/api/roles/industry', '/api/roles/recruiter', '/api/admin/users']) {
    const r = await api(forbidden, { token });
    assert.equal(r.status, 403, `Expected 403 for student calling ${forbidden}`);
  }

  // Student owns proj-ps-ai (200) but NOT proj-smartgrid (403)
  const ownProj = await api('/api/projects/proj-ps-ai', { token });
  assert.equal(ownProj.status, 200);
  const otherProj = await api('/api/projects/proj-smartgrid', { token });
  assert.equal(otherProj.status, 403);
});

test('Faculty Guide sees assigned projects only and cannot access HOD or Admin routes', async () => {
  const login = await api('/api/auth/login', {
    method: 'POST',
    body: { email: 'guide@projectsphere.demo', password: process.env.DEMO_PASSWORD_GUIDE || 'DemoGuide@2026' },
  });
  assert.equal(login.status, 200);
  assert.equal(login.data.user.role, 'FACULTY_GUIDE');
  const token = login.data.token;

  const guideDash = await api('/api/roles/guide', { token });
  assert.equal(guideDash.status, 200);
  const ids = guideDash.data.projects.map((p) => p.id);
  assert.ok(ids.includes('proj-ps-ai'));
  assert.ok(ids.includes('proj-mediscan'));
  assert.ok(!ids.includes('proj-smartgrid'), 'Guide must not see unassigned team proj-smartgrid');

  assert.equal((await api('/api/roles/hod', { token })).status, 403);
  assert.equal((await api('/api/roles/admin', { token })).status, 403);
});

test('HOD cannot access Admin system management and Admin cannot be forged', async () => {
  const hodLogin = await api('/api/auth/login', {
    method: 'POST',
    body: { email: 'hod@projectsphere.demo', password: process.env.DEMO_PASSWORD_HOD || 'DemoHod@2026' },
  });
  assert.equal(hodLogin.status, 200);
  assert.equal((await api('/api/roles/hod', { token: hodLogin.data.token })).status, 200);
  assert.equal((await api('/api/admin/users', { token: hodLogin.data.token })).status, 403);

  const adminLogin = await api('/api/auth/login', {
    method: 'POST',
    body: { email: 'admin@projectsphere.demo', password: process.env.DEMO_PASSWORD_ADMIN || 'DemoAdmin@2026' },
  });
  assert.equal(adminLogin.status, 200);
  const listUsers = await api('/api/admin/users', { token: adminLogin.data.token });
  assert.equal(listUsers.status, 200);
  assert.ok(Array.isArray(listUsers.data.users) && listUsers.data.users.length >= 7);
});

test('Recruiter sees public showcases only and Agent permission matrix is enforced on backend', async () => {
  const recLogin = await api('/api/auth/login', {
    method: 'POST',
    body: { email: 'recruiter@projectsphere.demo', password: process.env.DEMO_PASSWORD_RECRUITER || 'DemoRecruiter@2026' },
  });
  assert.equal(recLogin.status, 200);
  const recDash = await api('/api/roles/recruiter', { token: recLogin.data.token });
  assert.equal(recDash.status, 200);
  assert.ok(recDash.data.projects.every((p) => p.id !== 'proj-smartgrid'));

  // Recruiter cannot run internal project agents -> 403
  const blockedAgent = await api('/api/agents/architect', {
    method: 'POST',
    token: recLogin.data.token,
    body: { title: 'Probe' },
  });
  assert.equal(blockedAgent.status, 403);

  // Examiner can run viva agent (200) but is blocked from scrum agent (403)
  const exLogin = await api('/api/auth/login', {
    method: 'POST',
    body: { email: 'examiner@projectsphere.demo', password: process.env.DEMO_PASSWORD_EXAMINER || 'DemoExaminer@2026' },
  });
  assert.equal(exLogin.status, 200);
  const allowedViva = await api('/api/agents/viva', {
    method: 'POST',
    token: exLogin.data.token,
    body: { title: 'ProjectSphere' },
  });
  assert.equal(allowedViva.status, 200);
  assert.equal(allowedViva.data.output.executionMode, 'DEMO_MODE');

  const blockedScrum = await api('/api/agents/scrum', {
    method: 'POST',
    token: exLogin.data.token,
    body: { title: 'ProjectSphere' },
  });
  assert.equal(blockedScrum.status, 403);
});
