export interface JoinedInviteEntry {
  id: string;
  code: string;
  joinRole: 'member' | 'guide' | 'coGuide';
  name: string;
  email: string;
  prnOrDesignation: string;
  teamRole: string;
  joinedAt: string;
}

const STORAGE_KEY = 'ps-invite-roster';

export function buildInviteUrls(code: string, groupName: string, projectTitle: string) {
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://projectsphere-ai.vercel.app';
  const safeGroup = encodeURIComponent(groupName || 'Group D-17');
  const safeProj = encodeURIComponent(projectTitle || 'ProjectSphere AI');

  const studentUrl = `${origin}/join/${encodeURIComponent(code)}?role=member&group=${safeGroup}&project=${safeProj}`;
  const guideUrl = `${origin}/join/${encodeURIComponent(code)}?role=guide&group=${safeGroup}&project=${safeProj}`;

  const studentWhatsapp = `https://wa.me/?text=${encodeURIComponent(
    `Hey! Join our ProjectSphere final-year project team (${groupName || 'Group D-17'} — ${projectTitle || 'ProjectSphere AI'}) using this link:\n${studentUrl}`
  )}`;

  const guideWhatsapp = `https://wa.me/?text=${encodeURIComponent(
    `Respected Sir/Ma'am, please join our ProjectSphere group (${groupName || 'Group D-17'} — ${projectTitle || 'ProjectSphere AI'}) as Project Guide via this invitation link:\n${guideUrl}`
  )}`;

  return { studentUrl, guideUrl, studentWhatsapp, guideWhatsapp };
}

export function getInviteRoster(): JoinedInviteEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as JoinedInviteEntry[]) : [];
  } catch {
    return [];
  }
}

export function saveInviteJoin(entry: JoinedInviteEntry): JoinedInviteEntry[] {
  const current = getInviteRoster();
  const next = [entry, ...current].slice(0, 30);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
  return next;
}
