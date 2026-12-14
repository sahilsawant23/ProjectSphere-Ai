import type { SeriesPoint, KanbanColumn } from '@/types';

export const projectProgress: SeriesPoint[] = [
  { label: 'Jan', value: 18, value2: 12 },
  { label: 'Feb', value: 28, value2: 22 },
  { label: 'Mar', value: 42, value2: 35 },
  { label: 'Apr', value: 55, value2: 48 },
  { label: 'May', value: 68, value2: 60 },
  { label: 'Jun', value: 79, value2: 71 },
  { label: 'Jul', value: 88, value2: 80 },
];

export const commitActivity: SeriesPoint[] = [
  { label: 'Mon', value: 24 },
  { label: 'Tue', value: 38 },
  { label: 'Wed', value: 31 },
  { label: 'Thu', value: 47 },
  { label: 'Fri', value: 52 },
  { label: 'Sat', value: 18 },
  { label: 'Sun', value: 12 },
];

export const skillRadar = [
  { skill: 'Code', value: 88 },
  { skill: 'Docs', value: 76 },
  { skill: 'Research', value: 82 },
  { skill: 'Presentation', value: 71 },
  { skill: 'Teamwork', value: 90 },
  { skill: 'Innovation', value: 84 },
];

export const departmentDist = [
  { name: 'CSE', value: 142, color: '#10b981' },
  { name: 'IT', value: 98, color: '#0ea5e9' },
  { name: 'ECE', value: 76, color: '#8b5cf6' },
  { name: 'Mech', value: 54, color: '#f59e0b' },
  { name: 'Civil', value: 38, color: '#f43f5e' },
];

export const riskGauge = [
  { name: 'On Track', value: 78, fill: '#10b981' },
];

export const innovationTrend: SeriesPoint[] = [
  { label: 'W1', value: 62 },
  { label: 'W2', value: 65 },
  { label: 'W3', value: 71 },
  { label: 'W4', value: 74 },
  { label: 'W5', value: 79 },
  { label: 'W6', value: 83 },
  { label: 'W7', value: 88 },
  { label: 'W8', value: 91 },
];

export const kanbanColumns: KanbanColumn[] = [
  {
    id: 'backlog',
    title: 'Backlog',
    color: '#94a3b8',
    cards: [
      { id: 'c1', title: 'Set up CI/CD pipeline on Vercel', priority: 'medium', assignees: ['Aarav'], tags: ['devops'], progress: 0, due: 'Aug 2', comments: 3 },
      { id: 'c2', title: 'Literature review — transformer models', priority: 'low', assignees: ['Isha'], tags: ['research'], progress: 0, due: 'Aug 5', comments: 1 },
    ],
  },
  {
    id: 'inprogress',
    title: 'In Progress',
    color: '#0ea5e9',
    cards: [
      { id: 'c3', title: 'Build RAG pipeline with vector DB', priority: 'high', assignees: ['Aarav', 'Rohan'], tags: ['ai', 'backend'], progress: 65, due: 'Jul 28', comments: 8 },
      { id: 'c4', title: 'Design dashboard analytics module', priority: 'high', assignees: ['Isha'], tags: ['frontend'], progress: 40, due: 'Jul 30', comments: 5 },
    ],
  },
  {
    id: 'review',
    title: 'In Review',
    color: '#f59e0b',
    cards: [
      { id: 'c5', title: 'Auth flow with OTP verification', priority: 'urgent', assignees: ['Rohan'], tags: ['security', 'backend'], progress: 90, due: 'Jul 26', comments: 12 },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    color: '#10b981',
    cards: [
      { id: 'c6', title: 'Project synopsis approval', priority: 'medium', assignees: ['Aarav'], tags: ['docs'], progress: 100, due: 'Jul 20', comments: 4 },
      { id: 'c7', title: 'Database schema design', priority: 'high', assignees: ['Aarav', 'Isha'], tags: ['backend'], progress: 100, due: 'Jul 18', comments: 6 },
      { id: 'c8', title: 'UI wireframes & design system', priority: 'medium', assignees: ['Isha'], tags: ['design'], progress: 100, due: 'Jul 15', comments: 9 },
    ],
  },
];

export const leaderboard = [
  { rank: 1, name: 'Tanvi Deore', project: 'ProjectSphere AI (D-17)', score: 94, xp: 13240, avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100' },
  { rank: 2, name: 'Sahil Sawant', project: 'ProjectSphere AI (D-17)', score: 92, xp: 12890, avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100' },
  { rank: 3, name: 'Niraj Aher', project: 'ProjectSphere AI (D-17)', score: 89, xp: 11760, avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100' },
  { rank: 4, name: 'Pratap Jadhav', project: 'ProjectSphere AI (D-17)', score: 88, xp: 11240, avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=100' },
  { rank: 5, name: 'Sneha Patil', project: 'MediScan AI (D-12)', score: 85, xp: 10180, avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100' },
];

export const achievements = [
  { id: 'a1', name: 'First Commit', icon: 'GitCommit', desc: 'Push your first commit', unlocked: true },
  { id: 'a2', name: 'Sprint Sprinter', icon: 'Zap', desc: 'Complete 5 sprints', unlocked: true },
  { id: 'a3', name: 'Researcher', icon: 'BookOpen', desc: 'Cite 10 papers', unlocked: true },
  { id: 'a4', name: 'Night Owl', icon: 'Moon', desc: 'Code after midnight 7 days', unlocked: true },
  { id: 'a5', name: 'Bug Squasher', icon: 'Bug', desc: 'Close 50 issues', unlocked: false },
  { id: 'a6', name: 'Patent Pioneer', icon: 'Award', desc: 'File a patent', unlocked: false },
];

export const upcomingMeetings = [
  { id: 'm1', title: 'Weekly guide sync with Dr. Priya', time: 'Today, 4:00 PM', type: 'video', with: 'Dr. Priya Sharma' },
  { id: 'm2', title: 'Sprint planning — Team NeuralDoc', time: 'Tomorrow, 11:00 AM', type: 'video', with: 'Team (4)' },
  { id: 'm3', title: 'Industry mentor 1:1 — Vikram (TechCorp)', time: 'Fri, 2:30 PM', type: 'video', with: 'Vikram Reddy' },
];

export const notifications = [
  { id: 'n1', icon: 'GitPullRequest', text: 'PR #142 merged into main by Rohan', time: '12m ago', color: 'emerald' },
  { id: 'n2', icon: 'AlertTriangle', text: 'Deadline approaching: RAG pipeline — Jul 28', time: '1h ago', color: 'amber' },
  { id: 'n3', icon: 'Sparkles', text: 'AI Architect drafted your deployment plan', time: '3h ago', color: 'sky' },
  { id: 'n4', icon: 'Trophy', text: 'You moved up to rank #1 on the leaderboard', time: '5h ago', color: 'amber' },
  { id: 'n5', icon: 'MessageSquare', text: 'Dr. Priya commented on your SRS draft', time: '1d ago', color: 'violet' },
];

export const companies = ['Google', 'Microsoft', 'Amazon', 'Atlassian', 'OpenAI', 'Stripe', 'Vercel', 'GitHub', 'Notion', 'Linear', 'Figma', 'Netflix'];
export const universities = ['MIT', 'Stanford', 'IIT Bombay', 'NUS Singapore', 'ETH Zürich', 'Tsinghua', 'Oxford', 'CMU'];
