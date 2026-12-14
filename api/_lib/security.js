import crypto from 'node:crypto';

export const ROLES = [
  'STUDENT',
  'FACULTY_GUIDE',
  'HOD',
  'ADMIN',
  'INDUSTRY_PARTNER',
  'RECRUITER',
  'EXAMINER',
];

export const ROLE_TO_DASHBOARD = {
  STUDENT: '/student/dashboard',
  FACULTY_GUIDE: '/guide/dashboard',
  HOD: '/hod/dashboard',
  ADMIN: '/admin/dashboard',
  INDUSTRY_PARTNER: '/industry/dashboard',
  RECRUITER: '/recruiter/dashboard',
  EXAMINER: '/examiner/dashboard',
};

const COOKIE_NAME = 'ps_session';

function getSigningSecret() {
  return process.env.AUTH_SECRET || process.env.JWT_SECRET || 'projectsphere_dev_ephemeral_secret_replace_in_prod_env';
}

export function isUsingEnvSecret() {
  return Boolean(process.env.AUTH_SECRET || process.env.JWT_SECRET);
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;
  const expected = Buffer.from(keyHex, 'hex');
  const actual = crypto.scryptSync(password, salt, 64);
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

function toBase64Url(str) {
  return Buffer.from(str, 'utf8')
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function fromBase64Url(str) {
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
  return Buffer.from(b64, 'base64').toString('utf8');
}

export function signAuthToken(user) {
  const now = Math.floor(Date.now() / 1000);
  const header = toBase64Url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = toBase64Url(
    JSON.stringify({
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      department: user.department,
      teamId: user.teamId || null,
      assignedProjectIds: user.assignedProjectIds || [],
      iat: now,
      exp: now + 60 * 60 * 8,
    })
  );
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`${header}.${payload}`)
    .digest('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
  return `${header}.${payload}.${sig}`;
}

export function verifyAuthToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`${header}.${payload}`)
    .digest('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const claims = JSON.parse(fromBase64Url(payload));
    const now = Math.floor(Date.now() / 1000);
    if (!claims.exp || claims.exp < now) return null;
    if (!claims.sub || !ROLES.includes(claims.role)) return null;
    return claims;
  } catch {
    return null;
  }
}

export function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    out[k] = decodeURIComponent(v);
  }
  return out;
}

export function setSessionCookie(res, token) {
  const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
  const cookie = `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60 * 60 * 8}${isProd ? '; Secure' : ''}`;
  res.setHeader('Set-Cookie', cookie);
}

export function clearSessionCookie(res) {
  const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
  res.setHeader('Set-Cookie', `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${isProd ? '; Secure' : ''}`);
}

export function sendJson(res, statusCode, payload) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    return res.status(statusCode).json(payload);
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

export async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Reusable middleware: authenticateUser
 * Derives user identity & authoritative role ONLY from verified server JWT + registry lookup.
 */
export function createAuthMiddleware({ findUserById, appendAudit }) {
  function authenticateUser(req, res, next) {
    const authHeader = req.headers?.authorization || req.headers?.Authorization || '';
    const bearer = typeof authHeader === 'string' && authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
    const cookies = parseCookies(req.headers?.cookie || '');
    const token = bearer || cookies[COOKIE_NAME];

    const claims = verifyAuthToken(token);
    if (!claims) {
      return sendJson(res, 401, {
        error: 'Authentication required. Valid server session token missing or expired.',
        code: 'UNAUTHORIZED',
      });
    }

    const dbUser = findUserById(claims.sub);
    if (dbUser) {
      if (dbUser.status === 'SUSPENDED') {
        appendAudit({
          actorUserId: dbUser.id,
          actorEmail: dbUser.email,
          actorRole: dbUser.role,
          eventType: 'SUSPENDED_ACCESS_BLOCKED',
          resourcePath: req.url || '',
          outcome: 'DENIED',
          detail: 'Blocked request from suspended account',
        });
        return sendJson(res, 403, { error: 'Account is suspended by administrator.', code: 'ACCOUNT_SUSPENDED' });
      }
      req.user = {
        id: dbUser.id,
        name: dbUser.name,
        email: dbUser.email,
        role: dbUser.role,
        department: dbUser.department,
        year: dbUser.year,
        teamId: dbUser.teamId,
        assignedProjectIds: dbUser.assignedProjectIds || [],
        status: dbUser.status,
        verified: dbUser.verified,
        avatar: dbUser.avatar,
      };
    } else if (claims.role === 'STUDENT') {
      // Cold serverless fallback ONLY for signed STUDENT accounts created at runtime
      req.user = {
        id: claims.sub,
        name: claims.name,
        email: claims.email,
        role: 'STUDENT',
        department: claims.department || 'Computer Science & Engineering',
        teamId: claims.teamId || 'team-d17',
        assignedProjectIds: claims.assignedProjectIds || ['proj-ps-ai'],
        status: 'ACTIVE',
        verified: true,
        avatar: '',
      };
    } else {
      return sendJson(res, 401, { error: 'Account not found in authoritative directory.', code: 'USER_NOT_FOUND' });
    }

    if (typeof next === 'function') return next();
    return true;
  }

  function authorizeRoles(...allowedRoles) {
    return (req, res, next) => {
      if (!req.user) {
        return sendJson(res, 401, { error: 'Authentication required.', code: 'UNAUTHORIZED' });
      }
      if (!allowedRoles.includes(req.user.role)) {
        appendAudit({
          actorUserId: req.user.id,
          actorEmail: req.user.email,
          actorRole: req.user.role,
          eventType: 'UNAUTHORIZED_ACCESS',
          resourcePath: req.url || '',
          outcome: 'DENIED',
          detail: `Blocked ${req.user.role} from accessing resource requiring [${allowedRoles.join(', ')}]`,
        });
        return sendJson(res, 403, {
          error: `403 Forbidden: Role "${req.user.role}" is not authorized to access this resource.`,
          code: 'ROLE_FORBIDDEN',
          actualRole: req.user.role,
          requiredRoles: allowedRoles,
        });
      }
      if (typeof next === 'function') return next();
      return true;
    };
  }

  function verifyResourceOwnership(resolveAllowedCheck) {
    return (req, res, next) => {
      if (!req.user) {
        return sendJson(res, 401, { error: 'Authentication required.', code: 'UNAUTHORIZED' });
      }
      const allowed = resolveAllowedCheck(req.user, req);
      if (!allowed) {
        appendAudit({
          actorUserId: req.user.id,
          actorEmail: req.user.email,
          actorRole: req.user.role,
          eventType: 'OWNERSHIP_VIOLATION',
          resourcePath: req.url || '',
          outcome: 'DENIED',
          detail: `Blocked cross-resource access by ${req.user.email} (${req.user.role})`,
        });
        return sendJson(res, 403, {
          error: '403 Forbidden: You do not own or hold mentor authorization for this resource.',
          code: 'OWNERSHIP_FORBIDDEN',
        });
      }
      if (typeof next === 'function') return next();
      return true;
    };
  }

  function validateRequest(validator) {
    return async (req, res, next) => {
      const body = await readJsonBody(req);
      if (body === null) {
        return sendJson(res, 400, { error: 'Malformed JSON body.', code: 'INVALID_JSON' });
      }
      req.validatedBody = body;
      const err = validator(body, req);
      if (err) {
        return sendJson(res, 400, { error: err, code: 'VALIDATION_ERROR' });
      }
      if (typeof next === 'function') return next();
      return true;
    };
  }

  return { authenticateUser, authorizeRoles, verifyResourceOwnership, validateRequest };
}

export async function runMiddlewares(req, res, middlewares) {
  for (const mw of middlewares) {
    let passed = false;
    await new Promise((resolve) => {
      const maybePromise = mw(req, res, () => {
        passed = true;
        resolve();
      });
      if (maybePromise === true) {
        passed = true;
        resolve();
      } else if (maybePromise && typeof maybePromise.then === 'function') {
        maybePromise.then((v) => {
          if (v === true) passed = true;
          resolve();
        });
      } else {
        // Response already sent via sendJson
        if (res.writableEnded || res.headersSent) {
          resolve();
        }
      }
    });
    if (!passed) return false;
  }
  return true;
}
