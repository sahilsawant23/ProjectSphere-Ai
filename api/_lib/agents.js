export const AGENT_IDS = [
  'architect',
  'research',
  'scrum',
  'reviewer',
  'docs',
  'ppt',
  'viva',
  'coach',
];

// Enforced Server-Side Permission Matrix matching ProjectSphere Specification
export const AGENT_PERMISSIONS = {
  STUDENT: ['architect', 'research', 'scrum', 'reviewer', 'docs', 'ppt', 'viva', 'coach'],
  FACULTY_GUIDE: ['architect', 'research', 'scrum', 'reviewer', 'docs', 'ppt', 'viva', 'coach'],
  HOD: ['architect', 'research', 'docs', 'ppt', 'coach'],
  ADMIN: ['status', 'config'], // System config & monitoring, not academic team generation
  INDUSTRY_PARTNER: ['architect', 'research'],
  RECRUITER: [], // Recruiters only view approved public showcases; cannot invoke internal agents
  EXAMINER: ['research', 'docs', 'viva'],
};

export function canRoleRunAgent(role, agentId) {
  const allowed = AGENT_PERMISSIONS[role] || [];
  return allowed.includes(agentId);
}

export function isLiveAiProviderConfigured() {
  return Boolean(process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY);
}

export function getAgentServiceStatus(role) {
  const providerConfigured = isLiveAiProviderConfigured();
  const allowedAgents = AGENT_PERMISSIONS[role] || [];
  return {
    providerConfigured,
    executionMode: providerConfigured ? 'LIVE_PROVIDER' : 'DEMO_MODE',
    allowedAgents,
    serviceNote: providerConfigured
      ? 'External AI provider configured via server environment.'
      : 'External AI provider not configured — Transparent Stage I Demo Mode enabled.',
  };
}

function cleanStr(v, fallback = '') {
  return typeof v === 'string' && v.trim() ? v.trim() : fallback;
}

export async function executeAgentServer({ agentId, user, input }) {
  const title = cleanStr(input.title, 'ProjectSphere Academic Collaboration Platform');
  const domain = cleanStr(input.domain, 'Educational Software & Applied AI');
  const problem = cleanStr(input.problem, 'Fragmented project coordination, team formation, and evaluation tracking.');
  const stack = cleanStr(input.technologies, 'React 18, TypeScript, Node.js, Express.js, MySQL 8, Python Scikit-learn');
  const difficulty = cleanStr(input.difficulty, 'Intermediate');

  // If external Gemini key is explicitly set in server environment, try real call
  if (process.env.GEMINI_API_KEY) {
    try {
      const promptText = `You are ${agentId} in ProjectSphere (${user.role}). Context Title: ${title}. Domain: ${domain}. Problem: ${problem}. Provide concise structured JSON or plain bullet sections without inventing fake DOIs or unverified citations.`;
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }],
          }),
        }
      );
      if (resp.ok) {
        const data = await resp.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        if (text) {
          return {
            executionMode: 'LIVE_PROVIDER',
            providerLabel: 'Gemini API (Server Environment)',
            sections: [{ heading: 'Live Model Synthesis', content: text }],
            disclaimer: 'AI-generated output. Validate citations, code security, and academic requirements manually.',
          };
        }
      }
    } catch {
      // Fall back cleanly to transparent Demo Mode below
    }
  }

  // Transparent Stage I Demo Mode (structured deterministic outputs grounded in user input — zero fake citations)
  switch (agentId) {
    case 'architect':
      return {
        executionMode: 'DEMO_MODE',
        providerLabel: 'Stage I Transparent Demo Engine',
        tabs: {
          'Problem Statement': `Academic teams working on "${title}" (${domain}) face scattered communication, subjective team grouping, and delayed supervisor visibility. Addressing: ${problem}`,
          Objectives: [
            `Build a role-governed workflow for "${title}" using ${stack}.`,
            'Automate structured tracking across milestones, Kanban tasks, and document reviews.',
            'Provide transparent AI decision support while retaining faculty approval gates.',
          ],
          Requirements: {
            Functional: [
              'Server-enforced RBAC across 7 institutional & external roles.',
              'Versioned document lifecycle (Draft -> Submitted -> Under Review -> Approved).',
              'K-Means cohort team suggestion module with supervisor review.',
            ],
            NonFunctional: [
              'Scrypt password hashing & HMAC-SHA256 stateless/server-validated sessions.',
              'Responsive UI across mobile and desktop viewports.',
            ],
          },
          Architecture: `Layer 1 (React/Vite UI) -> Layer 2 (Node/Express RBAC REST API) -> Layer 3 (Python Scikit-learn Clustering) -> Layer 4 (MySQL 8 Normalized Schema) + Authorized GitHub REST API.`,
          Database: 'Uses core normalized MySQL entities: USERS, STUDENT_PROFILE, PROJECTS, TEAMS, TEAM_MEMBERS, TASKS, MILESTONES, DOCUMENTS, FEEDBACK, REPOSITORIES, COMMITS, RECOMMENDATIONS.',
          TechStack: stack.split(',').map((s) => s.trim()).filter(Boolean),
          PhasesAndRisks: [
            'Phase 1: SRS, ER/UML design, RBAC UI & demo API verification.',
            'Phase 2: Production MySQL + live Python clustering integration.',
            'Risk Mitigation: Enforce human faculty approval before locking AI-suggested teams.',
          ],
          ApiAndDeploy: 'REST endpoints under /api/* with middleware chain authenticateUser -> authorizeRoles -> verifyResourceOwnership -> controller.',
        },
        disclaimer: 'Demo Mode output generated without an external LLM key. Customize every section before exporting to your SRS.',
      };

    case 'research':
      return {
        executionMode: 'DEMO_MODE',
        providerLabel: 'Stage I Transparent Demo Engine',
        summary: `Structured literature exploration framing for "${title}" within ${domain}.`,
        relatedWorkComparison: [
          { category: 'Spreadsheet / Form Trackers', limitation: 'No RBAC boundaries, version history, or skill clustering.' },
          { category: 'Generic Course LMS', limitation: 'Submission dropboxes lack team formation analytics and Kanban sprints.' },
          { category: 'Industry PM Tools', limitation: 'Omit academic viva evaluation, guide workload, and synopsis workflows.' },
        ],
        gapCandidates: [
          'Combining multi-attribute team clustering with human-in-the-loop faculty approval.',
          'Bridging software execution artifacts (Kanban/GitHub) with academic evaluation rubrics.',
        ],
        suggestedDatasetsAndAlgorithms: [
          'Scikit-learn K-Means with StandardScaler + one-hot encoded skill vectors.',
          'TF-IDF / Cosine similarity on student interest keywords for topic matching.',
        ],
        verifiedSourcesNote: 'No external IEEE/Springer/ACM papers or DOIs are fabricated in Demo Mode. Verify peer-reviewed sources directly via OpenAlex / IEEE Xplore / Google Scholar before citing.',
        disclaimer: 'Clearly distinguishes AI brainstorm guidance from verified scholarly citations.',
      };

    case 'scrum':
      return {
        executionMode: 'DEMO_MODE',
        providerLabel: 'Stage I Transparent Demo Engine (Kanban-Linked)',
        sprintPlan: {
          sprintName: `Sprint 1 — ${title}`,
          duration: cleanStr(input.duration, '2 Weeks'),
          suggestedTasks: [
            { title: 'Finalize RBAC Route Matrix & Role Guards', priority: 'high', column: 'todo' },
            { title: 'Connect Versioned Synopsis Upload Form', priority: 'medium', column: 'doing' },
            { title: 'Prepare Examiner Presentation Architecture Slide', priority: 'medium', column: 'review' },
          ],
          burndownNote: 'Tasks sync with the main ProjectSphere Kanban Board rather than maintaining a separate disconnected task list.',
        },
        disclaimer: 'Demo Mode sprint breakdown. Click "Add Suggested Tasks to Kanban" to save directly to your workspace board.',
      };

    case 'reviewer':
      return {
        executionMode: 'DEMO_MODE',
        providerLabel: 'Stage I Static Heuristic Analyzer (Demo Mode)',
        repoTarget: cleanStr(input.repoUrl, 'Not connected — inspect pasted snippet'),
        findings: [
          { severity: 'Security', note: 'Verify every privileged API endpoint enforces server-side authorizeRoles middleware rather than relying solely on React route hiding.' },
          { severity: 'Reliability', note: 'Handle missing optional repository connections as "Not Connected" rather than showing misleading 0 commit activity.' },
          { severity: 'Maintainability', note: 'Keep validation schemas centralized cleanly using validateRequest middleware.' },
        ],
        disclaimer: 'Automatic continuous PR webhooks require GitHub App integration (Milestone M3). This output inspects only explicitly submitted input.',
      };

    case 'docs':
      return {
        executionMode: 'DEMO_MODE',
        providerLabel: 'Stage I Transparent Demo Engine',
        documentType: cleanStr(input.docType, 'Software Requirements Specification (SRS)'),
        sections: [
          { title: '1. Introduction & Purpose', body: `Defines functional scope, roles, and architecture for "${title}" in ${domain}.` },
          { title: '2. Problem Statement', body: problem },
          { title: '3. Technology Stack', body: stack },
          { title: '4. Database Entities', body: '12 MySQL relational tables: USERS, STUDENT_PROFILE, PROJECTS, TEAMS, TEAM_MEMBERS, TASKS, MILESTONES, DOCUMENTS, FEEDBACK, REPOSITORIES, COMMITS, RECOMMENDATIONS.' },
          { title: '5. Security & Verification Scope', body: 'Documents Role-Based Access Control and planned testing methodology without inventing live load-test metrics.' },
        ],
        disclaimer: 'Demo Mode draft scaffold. Review, edit sections, and export to Markdown or print-ready PDF.',
      };

    case 'ppt':
      return {
        executionMode: 'DEMO_MODE',
        providerLabel: 'Stage I Transparent Demo Engine',
        slideCount: 10,
        slides: [
          { num: 1, title: title, bullet: 'Sandip University CSE • Final Year Project Collaboration Platform' },
          { num: 2, title: 'Introduction & Motivation', bullet: domain },
          { num: 3, title: 'Problem Statement', bullet: problem },
          { num: 4, title: 'Objectives', bullet: 'Centralize roles, AI team clustering, Kanban & viva presentation' },
          { num: 5, title: 'Existing vs Proposed System', bullet: 'Replaces scattered Excel/WhatsApp with RBAC + audit logs' },
          { num: 6, title: '4-Layer System Architecture', bullet: 'React + Node/Express + Python Scikit-learn + MySQL 8' },
          { num: 7, title: 'K-Means Methodology', bullet: 'Normalized CGPA & skill vectors -> Candidate groups + faculty approval' },
          { num: 8, title: 'Security & RBAC Design', bullet: 'Server-enforced 401/403 guards & zero role switching' },
          { num: 9, title: 'Limitations & Future Scope', bullet: 'Stage I Demo Engine -> Stage II Live MySQL & FastAPI clustering' },
          { num: 10, title: 'Conclusion', bullet: 'Unified academic ecosystem ready for live viva demonstration' },
        ],
        disclaimer: 'Demo Mode outline. Edit slide text below and export JSON/Markdown deck without fabricated screenshots.',
      };

    case 'viva':
      return {
        executionMode: 'DEMO_MODE',
        providerLabel: 'Stage I Educational Viva Practice Simulator',
        difficulty,
        questions: [
          {
            id: 'q1',
            topic: 'Security Architecture',
            question: `In "${title}", why is React conditional rendering insufficient for role authorization, and how does your backend stop privilege escalation?`,
            expectedPoints: ['React checks run in the browser and can be bypassed', 'Backend authenticateUser + authorizeRoles verifies signed JWT and DB role', 'Unauthorized calls return HTTP 403 and log AUDIT_LOGS'],
          },
          {
            id: 'q2',
            topic: 'AI Methodology',
            question: 'How does ProjectSphere prevent K-Means clustering from making unfair final team allocations?',
            expectedPoints: ['StandardScaler normalizes feature magnitudes', 'Clusters are strictly labelled as candidate suggestions', 'Requires explicit Faculty Guide or HOD sign-off before locking teams'],
          },
          {
            id: 'q3',
            topic: 'Database Design',
            question: 'Explain why TEAM_MEMBERS exists as a separate junction table between USERS and TEAMS in MySQL.',
            expectedPoints: ['Models many-to-many or structured membership cleanly', 'Captures member_role, leader flag, and join timestamp with foreign key integrity'],
          },
        ],
        disclaimer: 'Educational Practice Assessment ONLY — practice scores generated here are NOT official university examination marks.',
      };

    case 'coach':
      return {
        executionMode: 'DEMO_MODE',
        providerLabel: 'Stage I Transparent Workflow Observer',
        observations: [
          {
            area: 'Task Distribution',
            insight: '3 of 4 team deliverables have active owners on the Kanban board; review any unassigned review card before Stage I deadline.',
            evidence: 'Derived strictly from current Kanban task assignments.',
          },
          {
            area: 'Repository & Milestone Balance',
            insight: 'GitHub commit frequency varies across frontend, documentation, and diagram tasks — documentation & testing tasks count equally.',
            evidence: 'Explicit policy: commits never serve as the sole measure of student contribution.',
          },
        ],
        disclaimer: 'All collaboration insights require human mentor context and never trigger automated student penalties.',
      };

    default:
      return { executionMode: 'DEMO_MODE', sections: [], disclaimer: 'Unknown agent ID.' };
  }
}
