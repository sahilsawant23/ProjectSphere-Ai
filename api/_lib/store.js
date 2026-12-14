import { hashPassword, ROLES } from './security.js';

// Development / Exam Demo passwords sourced from env when provided, with dev-only defaults
const DEV_PASSWORDS = {
  STUDENT: process.env.DEMO_PASSWORD_STUDENT || 'DemoStudent@2026',
  FACULTY_GUIDE: process.env.DEMO_PASSWORD_GUIDE || 'DemoGuide@2026',
  HOD: process.env.DEMO_PASSWORD_HOD || 'DemoHod@2026',
  ADMIN: process.env.DEMO_PASSWORD_ADMIN || 'DemoAdmin@2026',
  INDUSTRY_PARTNER: process.env.DEMO_PASSWORD_INDUSTRY || 'DemoIndustry@2026',
  RECRUITER: process.env.DEMO_PASSWORD_RECRUITER || 'DemoRecruiter@2026',
  EXAMINER: process.env.DEMO_PASSWORD_EXAMINER || 'DemoExaminer@2026',
};

const globalStoreKey = '__projectsphere_server_store_v2__';

function createInitialStore() {
  const users = [
    {
      id: 'u_student_demo',
      name: 'Tanvi Deore',
      email: 'student@projectsphere.demo',
      role: 'STUDENT',
      passwordHash: hashPassword(DEV_PASSWORDS.STUDENT),
      department: 'School of Computer Sciences & Engineering',
      year: 'Final Year (Sem VII)',
      prn: '230105131399',
      teamId: 'team-d17',
      assignedProjectIds: ['proj-ps-ai'],
      status: 'ACTIVE',
      verified: true,
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      id: 'u_student_sahil',
      name: 'Sahil Sawant',
      email: 'sahilsawant.cse@sandipuniversity.edu.in',
      role: 'STUDENT',
      passwordHash: hashPassword(DEV_PASSWORDS.STUDENT),
      department: 'School of Computer Sciences & Engineering',
      year: 'Final Year (Sem VII)',
      prn: '230105131390',
      teamId: 'team-d17',
      assignedProjectIds: ['proj-ps-ai'],
      status: 'ACTIVE',
      verified: true,
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      id: 'u_student_other',
      name: 'Aarav Kulkarni',
      email: 'aarav.kulkarni@sandipuniversity.edu.in',
      role: 'STUDENT',
      passwordHash: hashPassword(DEV_PASSWORDS.STUDENT),
      department: 'School of Computer Sciences & Engineering',
      year: 'Final Year (Sem VII)',
      prn: '230105131455',
      teamId: 'team-d08',
      assignedProjectIds: ['proj-smartgrid'],
      status: 'ACTIVE',
      verified: true,
      avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      id: 'u_guide_demo',
      name: 'Dr. P. R. Patil',
      email: 'guide@projectsphere.demo',
      role: 'FACULTY_GUIDE',
      passwordHash: hashPassword(DEV_PASSWORDS.FACULTY_GUIDE),
      department: 'School of Computer Sciences & Engineering',
      year: 'Professor & Project Guide',
      teamId: null,
      assignedProjectIds: ['proj-ps-ai', 'proj-mediscan'],
      status: 'ACTIVE',
      verified: true,
      avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      id: 'u_hod_demo',
      name: 'Prof. Rajesh Khanna',
      email: 'hod@projectsphere.demo',
      role: 'HOD',
      passwordHash: hashPassword(DEV_PASSWORDS.HOD),
      department: 'School of Computer Sciences & Engineering',
      year: 'Head of Department',
      teamId: null,
      assignedProjectIds: ['proj-ps-ai', 'proj-mediscan', 'proj-smartgrid'],
      status: 'ACTIVE',
      verified: true,
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      id: 'u_admin_demo',
      name: 'Ananya Iyer',
      email: 'admin@projectsphere.demo',
      role: 'ADMIN',
      passwordHash: hashPassword(DEV_PASSWORDS.ADMIN),
      department: 'University Administration',
      year: 'System Administrator',
      teamId: null,
      assignedProjectIds: [],
      status: 'ACTIVE',
      verified: true,
      avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      id: 'u_industry_demo',
      name: 'Vikram Reddy',
      email: 'industry@projectsphere.demo',
      role: 'INDUSTRY_PARTNER',
      passwordHash: hashPassword(DEV_PASSWORDS.INDUSTRY_PARTNER),
      department: 'TechCorp Engineering',
      year: 'Industry Mentor',
      teamId: null,
      assignedProjectIds: ['proj-mediscan'],
      status: 'ACTIVE',
      verified: true,
      avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      id: 'u_recruiter_demo',
      name: 'Sara Chen',
      email: 'recruiter@projectsphere.demo',
      role: 'RECRUITER',
      passwordHash: hashPassword(DEV_PASSWORDS.RECRUITER),
      department: 'Campus Talent Acquisition',
      year: 'Recruiter',
      teamId: null,
      assignedProjectIds: [],
      status: 'ACTIVE',
      verified: true,
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      id: 'u_examiner_demo',
      name: 'Dr. Marcus Lee',
      email: 'examiner@projectsphere.demo',
      role: 'EXAMINER',
      passwordHash: hashPassword(DEV_PASSWORDS.EXAMINER),
      department: 'External Evaluation Panel',
      year: 'External Examiner',
      teamId: null,
      assignedProjectIds: ['proj-ps-ai', 'proj-mediscan', 'proj-smartgrid'],
      status: 'ACTIVE',
      verified: true,
      avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
  ];

  const projects = [
    {
      id: 'proj-ps-ai',
      teamId: 'team-d17',
      groupCode: 'D-17',
      title: 'ProjectSphere: AI-Powered Final Year Project Collaboration Platform',
      domain: 'Educational SaaS & Applied ML',
      guideId: 'u_guide_demo',
      guideName: 'Dr. P. R. Patil',
      members: ['Tanvi Deore', 'Sahil Sawant', 'Niraj Aher', 'Pratap Jadhav'],
      status: 'Stage I Approved',
      progress: 88,
      isPublicShowcase: true,
      techStack: ['React 18', 'TypeScript', 'Node.js', 'MySQL 8', 'Python Scikit-learn'],
      repoUrl: 'https://github.com/sahilsawant23/ProjectSphere-Ai',
    },
    {
      id: 'proj-mediscan',
      teamId: 'team-d12',
      groupCode: 'D-12',
      title: 'MediScan Clinical Triage Decision Support',
      domain: 'Healthcare AI',
      guideId: 'u_guide_demo',
      guideName: 'Dr. P. R. Patil',
      industryPartnerId: 'u_industry_demo',
      members: ['Sneha Patil', 'Rohan Deshmukh', 'Ishita Joshi'],
      status: 'SRS Under Review',
      progress: 68,
      isPublicShowcase: true,
      techStack: ['Python', 'React', 'FastAPI', 'MySQL'],
      repoUrl: null,
    },
    {
      id: 'proj-smartgrid',
      teamId: 'team-d08',
      groupCode: 'D-08',
      title: 'SmartGrid Load Anomaly Forecaster',
      domain: 'IoT & Time-Series ML',
      guideId: 'u_other_guide',
      guideName: 'Prof. Neha Verma',
      members: ['Aarav Kulkarni', 'Karan Mehta'],
      status: 'At Risk — Pending Synopsis Revision',
      progress: 42,
      isPublicShowcase: false,
      techStack: ['Python', 'MQTT', 'React'],
      repoUrl: null,
    },
  ];

  const auditLogs = [
    {
      id: 'aud_init_1',
      actorUserId: 'u_admin_demo',
      actorEmail: 'admin@projectsphere.demo',
      actorRole: 'ADMIN',
      eventType: 'RBAC_BOOT',
      resourcePath: '/api/auth',
      outcome: 'SUCCESS',
      detail: 'Server RBAC policy and scrypt-hashed demo directory initialized.',
      createdAt: new Date().toISOString(),
    },
  ];

  const agentRuns = [];

  return { users, projects, auditLogs, agentRuns };
}

export function getStore() {
  if (!globalThis[globalStoreKey]) {
    globalThis[globalStoreKey] = createInitialStore();
  }
  return globalThis[globalStoreKey];
}

export function toPublicUser(u) {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    department: u.department,
    year: u.year,
    prn: u.prn,
    teamId: u.teamId,
    assignedProjectIds: u.assignedProjectIds || [],
    status: u.status,
    verified: Boolean(u.verified),
    avatar: u.avatar,
  };
}

export function findUserById(id) {
  return getStore().users.find((u) => u.id === id) || null;
}

export function findUserByEmail(email) {
  const clean = String(email || '').trim().toLowerCase();
  return getStore().users.find((u) => u.email.toLowerCase() === clean) || null;
}

export function createStudentUser({ name, email, password, prn, department }) {
  const store = getStore();
  const cleanEmail = String(email).trim().toLowerCase();
  if (findUserByEmail(cleanEmail)) {
    return { error: 'An account with this email already exists.' };
  }
  const newUser = {
    id: `u_stu_${Date.now().toString(36)}`,
    name: String(name).trim(),
    email: cleanEmail,
    // Security invariant: public registration ALWAYS creates STUDENT
    role: 'STUDENT',
    passwordHash: hashPassword(password),
    department: department || 'School of Computer Sciences & Engineering',
    year: 'Final Year (Sem VII)',
    prn: prn ? String(prn).trim() : undefined,
    teamId: 'team-d17',
    assignedProjectIds: ['proj-ps-ai'],
    status: 'ACTIVE',
    verified: true,
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
  };
  store.users.unshift(newUser);
  return { user: newUser };
}

export function adminProvisionUser({ name, email, password, role, department }) {
  const store = getStore();
  const cleanEmail = String(email).trim().toLowerCase();
  if (!ROLES.includes(role)) {
    return { error: 'Invalid RBAC role specified.' };
  }
  if (findUserByEmail(cleanEmail)) {
    return { error: 'User with this email already exists.' };
  }
  const newUser = {
    id: `u_adm_${Date.now().toString(36)}`,
    name: String(name).trim(),
    email: cleanEmail,
    role,
    passwordHash: hashPassword(password),
    department: department || 'School of Computer Sciences & Engineering',
    year: role === 'STUDENT' ? 'Final Year (Sem VII)' : role,
    teamId: role === 'STUDENT' ? 'team-d17' : null,
    assignedProjectIds: role === 'ADMIN' || role === 'RECRUITER' ? [] : ['proj-ps-ai'],
    status: 'ACTIVE',
    verified: true,
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
  };
  store.users.unshift(newUser);
  return { user: newUser };
}

export function adminUpdateUser(targetId, { role, status }) {
  const store = getStore();
  const target = store.users.find((u) => u.id === targetId);
  if (!target) return { error: 'Target user not found.' };
  if (role) {
    if (!ROLES.includes(role)) return { error: 'Invalid role.' };
    target.role = role;
  }
  if (status) {
    if (!['ACTIVE', 'SUSPENDED'].includes(status)) return { error: 'Invalid status.' };
    target.status = status;
  }
  return { user: target };
}

export function appendAudit(entry) {
  const store = getStore();
  const row = {
    id: `aud_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
    ...entry,
  };
  store.auditLogs.unshift(row);
  if (store.auditLogs.length > 100) store.auditLogs.length = 100;
  return row;
}

export function saveAgentRun(run) {
  const store = getStore();
  const row = {
    id: `run_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
    ...run,
  };
  store.agentRuns.unshift(row);
  if (store.agentRuns.length > 50) store.agentRuns.length = 50;
  return row;
}

export function getAgentRunsForUser(user) {
  const store = getStore();
  if (user.role === 'ADMIN') return store.agentRuns;
  if (user.role === 'HOD' || user.role === 'EXAMINER') {
    return store.agentRuns.filter((r) => user.assignedProjectIds.includes(r.projectId) || r.userId === user.id);
  }
  return store.agentRuns.filter((r) => r.userId === user.id);
}

export function getDemoCredentialsPublicList() {
  // Returns safe dev/demo identifiers for the External Examination Demonstration Login Box
  return [
    { role: 'STUDENT', email: 'student@projectsphere.demo', demoPassword: DEV_PASSWORDS.STUDENT, label: 'Student (Tanvi Deore)' },
    { role: 'FACULTY_GUIDE', email: 'guide@projectsphere.demo', demoPassword: DEV_PASSWORDS.FACULTY_GUIDE, label: 'Faculty Guide (Dr. P. R. Patil)' },
    { role: 'HOD', email: 'hod@projectsphere.demo', demoPassword: DEV_PASSWORDS.HOD, label: 'HOD (Prof. Rajesh Khanna)' },
    { role: 'ADMIN', email: 'admin@projectsphere.demo', demoPassword: DEV_PASSWORDS.ADMIN, label: 'Administrator (Ananya Iyer)' },
    { role: 'INDUSTRY_PARTNER', email: 'industry@projectsphere.demo', demoPassword: DEV_PASSWORDS.INDUSTRY_PARTNER, label: 'Industry Partner (Vikram Reddy)' },
    { role: 'RECRUITER', email: 'recruiter@projectsphere.demo', demoPassword: DEV_PASSWORDS.RECRUITER, label: 'Recruiter (Sara Chen)' },
    { role: 'EXAMINER', email: 'examiner@projectsphere.demo', demoPassword: DEV_PASSWORDS.EXAMINER, label: 'External Examiner (Dr. Marcus Lee)' },
  ];
}
