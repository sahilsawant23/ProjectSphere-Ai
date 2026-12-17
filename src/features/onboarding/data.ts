import type {
  StepMeta, Student, FacultyMember, RoadmapPhase, ResearchResource, GitHubRepo,
} from './types';

export const STEPS: StepMeta[] = [
  { id: 'details', label: 'Project Details', short: 'Details', icon: 'FileText', tip: 'Write a clear, specific abstract — it powers all downstream AI analysis.' },
  { id: 'team', label: 'Team Formation', short: 'Team', icon: 'Users', tip: 'Aim for balanced skills: one strong researcher, one builder, one presenter.' },
  { id: 'mentors', label: 'Faculty & Mentors', short: 'Mentors', icon: 'GraduationCap', tip: 'Pick a guide whose research areas overlap your domain for the best guidance.' },
  { id: 'analysis', label: 'Project Analysis', short: 'Analysis', icon: 'Sparkles', tip: 'AI scores your idea against 11M+ papers and patent databases.' },
  { id: 'documents', label: 'Document Management', short: 'Documents', icon: 'FolderOpen', tip: 'Upload your synopsis first — the AI extracts keywords to refine your analysis.' },
  { id: 'github', label: 'GitHub Integration', short: 'GitHub', icon: 'Github', tip: 'Connecting a repo unlocks live commit analytics and AI code review.' },
  { id: 'roadmap', label: 'AI Roadmap', short: 'Roadmap', icon: 'Route', tip: 'Drag tasks to reorder — dependencies auto-recalculate.' },
  { id: 'research', label: 'AI Research Center', short: 'Research', icon: 'BookOpen', tip: 'Read the top 3 IEEE papers before writing your synopsis.' },
  { id: 'preview', label: 'Dashboard Preview', short: 'Preview', icon: 'LayoutDashboard', tip: 'This is what your guide sees — make sure the health score is green.' },
  { id: 'submit', label: 'Final Submission', short: 'Submit', icon: 'CheckCircle2', tip: 'Generate the PDF summary last — it bundles everything for your guide.' },
];

export const DOMAINS = ['AI / Machine Learning', 'IoT & Embedded', 'Cybersecurity', 'Cloud & DevOps', 'Blockchain', 'Web & Mobile', 'Data Science', 'AR / VR', 'Computer Vision', 'NLP'];
export const CATEGORIES = ['Final Year Project', 'Mini Project', 'Hackathon', 'Research Paper', 'Startup Idea', 'Industry Project'];
export const PROJECT_TYPES = ['Software', 'Hardware', 'Hybrid', 'Research', 'Simulation'];
export const YEARS = ['2024-2025', '2023-2024', '2025-2026'];
export const SEMESTERS = ['Semester 7', 'Semester 8', 'Semester 6', 'Full Year'];
export const DEPARTMENTS = ['Computer Science & Engineering', 'Information Technology', 'Electronics & Communication', 'Mechanical Engineering', 'Civil Engineering', 'Electrical Engineering'];

export const STUDENTS: Student[] = [
  { id: 's1', name: 'Isha Verma', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100', department: 'CSE', skills: ['Python', 'TensorFlow', 'React', 'Data Viz'], cgpa: 9.1, availability: 'available', contribution: 30 },
  { id: 's2', name: 'Rohan Singh', avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100', department: 'CSE', skills: ['Node.js', 'Docker', 'AWS', 'PostgreSQL'], cgpa: 8.7, availability: 'available', contribution: 25 },
  { id: 's3', name: 'Kavya Nair', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100', department: 'IT', skills: ['UI/UX', 'Figma', 'React', 'Tailwind'], cgpa: 9.3, availability: 'busy', contribution: 20 },
  { id: 's4', name: 'Aditya Rao', avatar: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=100', department: 'ECE', skills: ['Embedded C', 'Arduino', 'IoT', 'Sensors'], cgpa: 8.5, availability: 'available', contribution: 15 },
  { id: 's5', name: 'Sneha Patil', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100', department: 'CSE', skills: ['PyTorch', 'NLP', 'Transformers', 'Research'], cgpa: 9.5, availability: 'available', contribution: 10 },
  { id: 's6', name: 'Arjun Kumar', avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100', department: 'IT', skills: ['Go', 'Kubernetes', 'CI/CD', 'Microservices'], cgpa: 8.9, availability: 'unavailable', contribution: 0 },
];

export const FACULTY: FacultyMember[] = [
  { id: 'f1', name: 'Dr. Priya Sharma', avatar: 'https://images.pexels.com/photos/5905989/pexels-photo-5905989.jpeg?auto=compress&cs=tinysrgb&w=100', designation: 'Associate Professor', experience: 12, specialization: 'Machine Learning & Computer Vision', projectsGuided: 47, rating: 4.9, availability: 'available', researchAreas: ['Deep Learning', 'Image Processing', 'Edge AI'] },
  { id: 'f2', name: 'Prof. Rajesh Khanna', avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=100', designation: 'Professor', experience: 22, specialization: 'IoT & Embedded Systems', projectsGuided: 63, rating: 4.7, availability: 'limited', researchAreas: ['IoT', 'Embedded Systems', 'Wireless Networks'] },
  { id: 'f3', name: 'Dr. Ananya Iyer', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100', designation: 'Assistant Professor', experience: 7, specialization: 'Blockchain & Distributed Systems', projectsGuided: 18, rating: 4.8, availability: 'available', researchAreas: ['Blockchain', 'Smart Contracts', 'Cryptography'] },
  { id: 'f4', name: 'Dr. Marcus Lee', avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=100', designation: 'Visiting Professor', experience: 15, specialization: 'NLP & Large Language Models', projectsGuided: 31, rating: 4.6, availability: 'limited', researchAreas: ['NLP', 'Transformers', 'LLMs'] },
];

export const INDUSTRY_MENTORS: FacultyMember[] = [
  { id: 'im1', name: 'Vikram Reddy', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100', designation: 'Principal Engineer, Sahyadri Systems', experience: 9, specialization: 'Cloud Infrastructure & ML Ops', projectsGuided: 12, rating: 4.8, availability: 'available', researchAreas: ['MLOps', 'Cloud', 'Kubernetes'] },
  { id: 'im2', name: 'Meera Deshpande', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100', designation: 'Lead Architect, Persistent Labs', experience: 6, specialization: 'System Architecture & Applied AI', projectsGuided: 8, rating: 4.5, availability: 'available', researchAreas: ['Architecture', 'AI Ethics', 'Product'] },
];

export const ANALYSIS_RESULT = {
  innovationScore: 84,
  complexityScore: 76,
  difficulty: 'High',
  researchGap: 'Multi-object waste detection in uncontrolled environments and zero-shot novel item flagging remain unsolved across 5 analyzed papers.',
  commercialPotential: 88,
  patentPotential: 78,
  estimatedCost: '$1,200 - $2,000',
  expectedTimeline: '16-17 weeks',
  riskLevel: 'Medium',
  riskScore: 42,
  successProbability: 81,
};

export const ANALYSIS_PHASES: { id: string; label: string }[] = [
  { id: 'similar', label: 'Searching similar projects' },
  { id: 'papers', label: 'Analyzing research papers' },
  { id: 'innovation', label: 'Calculating innovation' },
  { id: 'patent', label: 'Checking patent similarity' },
  { id: 'timeline', label: 'Estimating timeline' },
  { id: 'suggestions', label: 'Generating suggestions' },
];

export const DEFAULT_GITHUB: GitHubRepo = {
  connected: false,
  url: '',
  branch: 'main',
  liveDemoUrl: '',
  figmaLink: '',
  docsLink: '',
  stars: 0,
  forks: 0,
  commits: 0,
  contributors: 0,
  languages: [],
  health: 0,
  recentActivity: [],
};

export const CONNECTED_REPO: GitHubRepo = {
  connected: true,
  url: 'https://github.com/aaravmehta/smart-waste-cv',
  branch: 'main',
  liveDemoUrl: 'https://waste-cv.vercel.app',
  figmaLink: 'https://figma.com/file/smart-waste',
  docsLink: 'https://docs.waste-cv.dev',
  stars: 142,
  forks: 23,
  commits: 287,
  contributors: 4,
  languages: [
    { name: 'Python', pct: 52 },
    { name: 'TypeScript', pct: 28 },
    { name: 'CSS', pct: 12 },
    { name: 'Docker', pct: 8 },
  ],
  health: 87,
  recentActivity: [
    { id: 'a1', type: 'commit', text: 'feat: add zero-shot CLIP flagging module', time: '2h ago' },
    { id: 'a2', type: 'pr', text: 'PR #48 merged: drone survey endpoint', time: '5h ago' },
    { id: 'a3', type: 'commit', text: 'refactor: optimize YOLOv8 inference pipeline', time: '1d ago' },
    { id: 'a4', type: 'issue', text: 'Issue #12 closed: edge latency > 200ms on Jetson', time: '2d ago' },
  ],
};

export const ROADMAP_MILESTONES: RoadmapPhase[] = [
  { id: 'rm1', week: 'Week 1-2', title: 'Research & Literature', tasks: ['Read 15 papers', 'Define problem statement', 'Finalize datasets'], dependencies: [], progress: 0, status: 'todo' },
  { id: 'rm2', week: 'Week 3', title: 'System Design', tasks: ['Architecture diagrams', 'API contracts', 'DB schema'], dependencies: ['rm1'], progress: 0, status: 'todo' },
  { id: 'rm3', week: 'Week 4-5', title: 'Dataset Preparation', tasks: ['Collect waste images', 'Data augmentation', 'Train/val split'], dependencies: ['rm2'], progress: 0, status: 'todo' },
  { id: 'rm4', week: 'Week 6-8', title: 'Model Development', tasks: ['Train YOLOv8', 'Integrate CLIP', 'Benchmark Swin'], dependencies: ['rm3'], progress: 0, status: 'todo' },
  { id: 'rm5', week: 'Week 9-10', title: 'Backend & API', tasks: ['FastAPI endpoints', 'Redis telemetry', 'Detection logging'], dependencies: ['rm4'], progress: 0, status: 'todo' },
  { id: 'rm6', week: 'Week 11', title: 'Frontend Dashboard', tasks: ['Real-time UI', 'Chart visualizations', 'Heatmaps'], dependencies: ['rm5'], progress: 0, status: 'todo' },
  { id: 'rm7', week: 'Week 12', title: 'Edge Deployment', tasks: ['Docker for Jetson', 'Deploy to bins', 'Field test'], dependencies: ['rm6'], progress: 0, status: 'todo' },
  { id: 'rm8', week: 'Week 13-14', title: 'Testing & Documentation', tasks: ['Integration tests', 'IEEE paper draft', 'Presentation prep'], dependencies: ['rm7'], progress: 0, status: 'todo' },
];

export const RESEARCH_RESOURCES: ResearchResource[] = [
  { id: 'r1', title: 'Deep Learning-Based Smart Waste Classification Using CNN', type: 'IEEE', source: 'IEEE Trans. Industrial Informatics', relevance: 92, summary: 'ResNet-50 on TrashNet achieving 94.3% accuracy across 6 waste categories.', url: 'https://ieeexplore.ieee.org' },
  { id: 'r2', title: 'IoT-Enabled Waste Management with Edge Computing', type: 'Springer', source: 'J. Network & Computer Apps', relevance: 85, summary: 'YOLOv5 + IoT for bin-level detection, reducing collection costs 31%.', url: 'https://link.springer.com' },
  { id: 'r3', title: 'Real-Time Garbage Detection on Edge Devices', type: 'ACM', source: 'ACM Embedded Systems Conf', relevance: 79, summary: 'YOLOv8-nano on Raspberry Pi 4 at 22 FPS with 12x model reduction.', url: 'https://dl.acm.org' },
  { id: 'r4', title: 'TrashNet — Open Waste Image Dataset', type: 'Dataset', source: 'GitHub', relevance: 88, summary: '2,527 images across 6 classes — the standard benchmark for waste CV.', url: 'https://github.com' },
  { id: 'r5', title: 'Ultralytics YOLOv8', type: 'Framework', source: 'GitHub', relevance: 95, summary: 'State-of-the-art real-time object detection with best speed/accuracy tradeoff.', url: 'https://github.com/ultralytics' },
  { id: 'r6', title: 'CLIP — Contrastive Language-Image Pretraining', type: 'Library', source: 'OpenAI', relevance: 84, summary: 'Enables zero-shot recognition of novel items via image-text embeddings.', url: 'https://openai.com/clip' },
  { id: 'r7', title: 'Google Cloud Vision API', type: 'API', source: 'Google Cloud', relevance: 71, summary: 'Pre-trained label detection — useful as a baseline before custom training.', url: 'https://cloud.google.com/vision' },
  { id: 'r8', title: 'Federated Learning for Distributed Computer Vision', type: 'Springer', source: 'Springer ML Journal', relevance: 76, summary: 'Survey of privacy-preserving distributed training for vision tasks.', url: 'https://link.springer.com' },
];

export const RESEARCH_GAP = [
  'Multi-object dense-scene detection in uncontrolled environments is unsolved',
  'Zero-shot recognition of novel waste categories without retraining is missing',
  'Federated learning across distributed bins without centralizing imagery is unexplored',
  'Closed-loop real-time feedback from detection to collection logistics is absent',
];

export const RESEARCH_FUTURE_SCOPE = [
  'Multi-modal fusion (vision + weight + spectroscopy) for sub-category sorting',
  'Drone-based landfill-scale mapping and detection',
  'Digital twin simulation for predictive waste-flow analytics',
  'Active learning loops to auto-label new waste categories from field data',
];

export const AI_SUGGESTIONS: Record<string, string[]> = {
  details: [
    'Add 2-3 quantifiable metrics to your problem statement to make it measurable.',
    'Mention the dataset you plan to use — it strengthens your abstract.',
  ],
  team: [
    'A 3-member team with distinct skill sets scores higher on compatibility.',
    'Include at least one member with research experience for the IEEE paper.',
  ],
  mentors: [
    'Choose a guide whose research areas overlap your project domain.',
    'An industry mentor adds commercial viability and real-world context.',
  ],
  documents: [
    'Upload your synopsis first — AI extracts keywords to refine your analysis.',
    'Keep document versions organized — examiners check for iterative refinement.',
  ],
  github: [
    'Commit early and often — your commit graph is visible to recruiters.',
    'A README with screenshots boosts your repository health score by ~15%.',
  ],
  roadmap: [
    'Front-load research and dataset prep — they are the most common delay points.',
    'Keep 1 buffer week before submission for integration testing.',
  ],
  research: [
    'Read the top 3 most relevant papers before finalizing your abstract.',
    'Cite at least 2 IEEE papers and 1 Springer paper for a balanced literature review.',
  ],
};

export const DOC_TYPES = [
  { id: 'synopsis', label: 'Synopsis', required: true },
  { id: 'proposal', label: 'Proposal', required: true },
  { id: 'srs', label: 'SRS', required: true },
  { id: 'papers', label: 'Research Papers', required: false },
  { id: 'presentation', label: 'Presentation', required: true },
  { id: 'architecture', label: 'Architecture Diagram', required: false },
];
