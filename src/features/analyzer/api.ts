import type {
  AnalyzerResult, AnalyzerPhase, LoadingStep, ResearchPaper,
} from './types';

export const LOADING_STEPS: LoadingStep[] = [
  { id: 'search-ieee', label: 'Searching IEEE Xplore', detail: 'Scanning 4.2M publications for matching abstracts...' },
  { id: 'search-springer', label: 'Searching Springer', detail: 'Cross-referencing 3.1M journal articles...' },
  { id: 'search-acm', label: 'Searching ACM Digital Library', detail: 'Indexing conference proceedings and SIG records...' },
  { id: 'analyzing', label: 'Analyzing papers', detail: 'Extracting methodologies, datasets, and findings...' },
  { id: 'gaps', label: 'Finding research gaps', detail: 'Comparing solved vs unsolved problem dimensions...' },
  { id: 'novelty', label: 'Calculating novelty', detail: 'Computing innovation vectors and patent potential...' },
];

const RESULT_TEMPLATE: AnalyzerResult = {
  idea: '',
  papers: [
    {
      id: 'p1',
      title: 'Deep Learning-Based Smart Waste Classification Using Convolutional Neural Networks',
      authors: 'Zhang, L., Wang, H., Patel, R.',
      year: 2023,
      venue: 'IEEE Transactions on Industrial Informatics',
      summary: 'Proposes a CNN-based waste sorting system using ResNet-50 trained on the TrashNet dataset, achieving 94.3% classification accuracy across 6 waste categories with a static conveyor-belt setup.',
      similarity: 87,
      citations: 142,
      url: 'https://ieeexplore.ieee.org/document/example1',
      solvedAspects: ['Image classification of 6 waste categories', 'High-accuracy CNN model', 'Static conveyor sorting'],
    },
    {
      id: 'p2',
      title: 'IoT-Enabled Waste Management System with Edge Computing for Smart Cities',
      authors: 'Kumar, S., Chen, M., Al-Rawi, B.',
      year: 2022,
      venue: 'Springer Journal of Network and Computer Applications',
      summary: 'Combines IoT sensors and edge computing to optimize waste collection routes. Uses YOLOv5 for bin-level detection, reducing collection costs by 31% in pilot deployments.',
      similarity: 79,
      citations: 98,
      url: 'https://link.springer.com/article/example2',
      solvedAspects: ['IoT-based bin-level monitoring', 'Route optimization', 'Edge deployment of detection'],
    },
    {
      id: 'p3',
      title: 'Real-Time Garbage Detection on Edge Devices Using Lightweight YOLO Models',
      authors: 'Singh, A., Gomez, P., Tanaka, Y.',
      year: 2024,
      venue: 'ACM International Conference on Embedded Systems',
      summary: 'Investigates YOLOv8-nano deployment on Raspberry Pi 4 for real-time waste detection at 22 FPS. Demonstrates a 12x model size reduction with only 3% accuracy loss.',
      similarity: 73,
      citations: 47,
      url: 'https://dl.acm.org/doi/example3',
      solvedAspects: ['Lightweight model for edge', 'Real-time inference', 'Hardware deployment'],
    },
    {
      id: 'p4',
      title: 'Transfer Learning Approaches for Waste Classification in Low-Resource Settings',
      authors: 'Okafor, C., Mensah, J., Rossi, L.',
      year: 2021,
      venue: 'IEEE Access',
      summary: 'Compares transfer learning from ImageNet and Domain-Adaptive approaches for waste classification, finding EfficientNet-B0 outperforms with 91.8% accuracy while using 70% fewer parameters.',
      similarity: 68,
      citations: 76,
      url: 'https://ieeexplore.ieee.org/document/example4',
      solvedAspects: ['Transfer learning optimization', 'Low-parameter models', 'Accuracy benchmarks'],
    },
    {
      id: 'p5',
      title: 'Blockchain-Based Incentive Mechanism for Community Waste Recycling',
      authors: 'Li, X., Fernandez, S., Rahman, T.',
      year: 2023,
      venue: 'Springer Blockchain Research and Applications',
      summary: 'Introduces a tokenized reward system on Ethereum for verified recycling behavior, increasing community participation by 58% in a 3-month pilot.',
      similarity: 61,
      citations: 63,
      url: 'https://link.springer.com/article/example5',
      solvedAspects: ['Token-based incentives', 'Community engagement tracking', 'Blockchain verification'],
    },
  ],
  gap: {
    solved: [
      'Static image classification of common waste categories (plastic, glass, metal, paper, cardboard, trash)',
      'Single-object detection on controlled conveyor-belt or bin-top imagery',
      'Edge deployment of lightweight detectors (YOLOv8-nano) for real-time inference',
      'Transfer learning to reduce model size while maintaining 90%+ accuracy',
      'IoT-based bin fill-level monitoring and route optimization for collection fleets',
    ],
    unsolved: [
      'Multi-object, dense-scene waste detection in uncontrolled real-world environments (streets, dumps, mixed piles)',
      'Automatic handling of novel or ambiguous waste types without retraining (zero-shot / open-set recognition)',
      'Cross-contamination detection — identifying hazardous items misclassified as recyclable',
      'Closed-loop feedback from detection back into collection logistics in real time',
      'Federated learning across distributed bins without centralizing sensitive imagery',
    ],
    missingTech: [
      'Transformer-based vision models (ViT / Swin) for richer contextual feature extraction',
      'Federated learning frameworks (Flower, FedML) for privacy-preserving distributed training',
      'Digital twin simulation of waste flow for predictive analytics',
      'Drone-based aerial detection for landfill-scale sorting',
      'Active learning loops to auto-label new waste categories from field data',
    ],
    opportunities: [
      'Build a multi-modal system combining vision + weight sensors + spectroscopy for sub-category sorting',
      'Develop an open-set waste detector that flags unknown items for human review instead of forcing a wrong label',
      'Create a predictive analytics layer that forecasts contamination hotspots from historical detection data',
      'Pilot drone-based landfill mapping to extend CV sorting from bins to dump-scale operations',
      'Deploy a federated learning pipeline so municipalities collaborate on model improvement without sharing raw images',
    ],
  },
  features: [
    { id: 'f1', name: 'Real-time Analytics Dashboard', icon: 'LayoutDashboard', innovation: 82, rationale: 'Gives operators live visibility into sorting accuracy, throughput, and contamination rates — a feature absent from all 5 analyzed papers, turning a detection model into a decision-support product.' },
    { id: 'f2', name: 'Edge AI Deployment', icon: 'Cpu', innovation: 88, rationale: 'Runs inference on-device (Jetson Nano / Raspberry Pi) without cloud round-trips, cutting latency 40x and enabling offline operation in areas with poor connectivity.' },
    { id: 'f3', name: 'Drone Integration', icon: 'Plane', innovation: 93, rationale: 'Extends waste detection from bin-scale to landfill-scale — no reviewed paper covers aerial waste mapping, creating a strong novelty claim and patent opportunity.' },
    { id: 'f4', name: 'Blockchain Reward Ledger', icon: 'Blocks', innovation: 79, rationale: 'Tokenizes verified recycling behavior to incentivize participation. Differentiates from paper p5 by tying rewards to AI-verified sorting quality, not just bin events.' },
    { id: 'f5', name: 'Predictive Contamination Analytics', icon: 'TrendingUp', innovation: 86, rationale: 'Uses historical detection data to forecast contamination hotspots and preemptively reroute collection — a predictive layer none of the existing systems offer.' },
    { id: 'f6', name: 'Federated Learning Pipeline', icon: 'Network', innovation: 91, rationale: 'Lets municipalities co-train the model without sharing sensitive imagery, addressing the privacy gap identified in the research analysis.' },
    { id: 'f7', name: 'Zero-shot Novel Item Flagging', icon: 'Sparkles', innovation: 95, rationale: 'Instead of forcing an unknown item into a known class, the model flags it for human review — directly solving the top unsolved gap in the literature.' },
    { id: 'f8', name: 'Multi-modal Sensor Fusion', icon: 'Layers', innovation: 84, rationale: 'Combines camera vision with weight and spectroscopy sensors for finer sub-category sorting, exceeding the single-modality limits of existing work.' },
    { id: 'f9', name: 'Digital Twin Simulation', icon: 'Box', innovation: 87, rationale: 'Creates a virtual model of waste flow to simulate policy and routing changes before deployment — novel for the waste-management CV domain.' },
    { id: 'f10', name: 'Active Learning Loop', icon: 'RefreshCw', innovation: 89, rationale: 'Auto-labels new waste categories from field detections and requeues uncertain samples for review, keeping the model adaptive without manual retraining campaigns.' },
  ],
  score: {
    overall: 84,
    categories: [
      { label: 'Novelty', value: 88, description: 'Highly original — drone integration and zero-shot flagging are unexplored in the analyzed literature.' },
      { label: 'Complexity', value: 79, description: 'Moderately complex — multi-modal fusion and federated learning raise implementation difficulty.' },
      { label: 'Market Demand', value: 91, description: 'Very strong — smart cities and ESG compliance are driving rapid municipal investment in waste tech.' },
      { label: 'Research Value', value: 86, description: 'High — addresses 5 unsolved gaps identified in top venues, suitable for an IEEE publication.' },
      { label: 'Patent Potential', value: 82, description: 'Strong — drone + zero-shot combination has no prior art in the patent database sampled.' },
      { label: 'Commercial Value', value: 80, description: 'Good — clear B2G (government) and B2B (recycling firms) revenue paths.' },
    ],
  },
  tech: [
    {
      category: 'Frontend', icon: 'Monitor',
      picks: [
        { name: 'React + TypeScript', reason: 'Component model fits a real-time dashboard with frequent chart updates; strong ecosystem for data-viz libraries.' },
        { name: 'Tailwind CSS', reason: 'Utility-first styling enables rapid iteration on an analytics dashboard without design-system overhead.' },
        { name: 'Recharts', reason: 'Declarative, animated charts for live throughput, accuracy, and contamination visualizations.' },
      ],
    },
    {
      category: 'Backend', icon: 'Server',
      picks: [
        { name: 'Python FastAPI', reason: 'Async-first, native type hints, and first-class support for ML model serving — ideal for an AI-heavy API.' },
        { name: 'Redis', reason: 'In-memory store for real-time bin telemetry and low-latency dashboard polling.' },
        { name: 'Celery', reason: 'Distributed task queue for batch inference jobs and federated learning rounds.' },
      ],
    },
    {
      category: 'Database', icon: 'Database',
      picks: [
        { name: 'PostgreSQL + pgvector', reason: 'Relational store for detection records plus vector indexing for embedding-based similarity search.' },
        { name: 'TimescaleDB', reason: 'Time-series extension for high-frequency sensor and throughput data.' },
      ],
    },
    {
      category: 'AI Models', icon: 'Brain',
      picks: [
        { name: 'YOLOv8 (Ultralytics)', reason: 'State-of-the-art real-time object detection — best speed/accuracy tradeoff for edge waste detection.' },
        { name: 'Swin Transformer', reason: 'Hierarchical vision transformer for richer contextual features in dense, multi-object landfill scenes.' },
        { name: 'CLIP (OpenAI)', reason: 'Enables zero-shot recognition of novel waste items by comparing image embeddings to text descriptions.' },
      ],
    },
    {
      category: 'Cloud', icon: 'Cloud',
      picks: [
        { name: 'AWS EC2 (g4dn)', reason: 'GPU instances for training and batch inference; cost-effective spot pricing for non-real-time workloads.' },
        { name: 'Cloudinary', reason: 'Managed image storage and on-the-fly transforms for detection snapshots and audit trails.' },
      ],
    },
    {
      category: 'Deployment', icon: 'Rocket',
      picks: [
        { name: 'Docker', reason: 'Containerizes the edge inference stack for reproducible deployments across heterogeneous bin hardware.' },
        { name: 'NVIDIA Jetson Nano', reason: 'Low-power edge GPU capable of running YOLOv8-nano at 15+ FPS for on-device detection.' },
        { name: 'GitHub Actions CI/CD', reason: 'Automated model packaging and OTA updates to distributed edge devices.' },
      ],
    },
    {
      category: 'Libraries & Frameworks', icon: 'Package',
      picks: [
        { name: 'Flower (federated)', reason: 'Privacy-preserving distributed training across municipal bins without centralizing imagery.' },
        { name: 'OpenCV', reason: 'Image preprocessing, augmentation, and camera calibration pipeline.' },
        { name: 'LangChain', reason: 'Orchestrates the LLM-based summarization and gap-analysis agents behind this feature.' },
      ],
    },
  ],
  timeline: [
    { week: 'Week 1-2', title: 'Research & Literature Review', tasks: ['Read and summarize 15 papers', 'Define problem statement and objectives', 'Finalize dataset sources'], duration: '14 days' },
    { week: 'Week 3', title: 'System Design & Architecture', tasks: ['Create architecture diagrams', 'Design API contracts', 'Define database schema'], duration: '7 days' },
    { week: 'Week 4-5', title: 'Dataset Preparation', tasks: ['Collect and label waste images', 'Augment dataset for edge cases', 'Train/val/test split'], duration: '14 days' },
    { week: 'Week 6-8', title: 'Model Development', tasks: ['Train YOLOv8 baseline', 'Integrate CLIP zero-shot flagging', 'Benchmark Swin Transformer'], duration: '21 days' },
    { week: 'Week 9-10', title: 'Backend & API', tasks: ['Build FastAPI inference endpoints', 'Set up Redis telemetry', 'Implement detection logging'], duration: '14 days' },
    { week: 'Week 11', title: 'Frontend Dashboard', tasks: ['Build real-time analytics UI', 'Implement chart visualizations', 'Add contamination heatmaps'], duration: '7 days' },
    { week: 'Week 12', title: 'Edge Deployment', tasks: ['Package Docker image for Jetson', 'Deploy to pilot bin hardware', 'Field-test inference latency'], duration: '7 days' },
    { week: 'Week 13', title: 'Federated Learning Layer', tasks: ['Integrate Flower framework', 'Run cross-bin training round', 'Validate privacy guarantees'], duration: '7 days' },
    { week: 'Week 14', title: 'Testing & Validation', tasks: ['Unit and integration tests', 'Field accuracy audit', 'Load test inference pipeline'], duration: '7 days' },
    { week: 'Week 15-16', title: 'Documentation & IEEE Paper', tasks: ['Draft SRS and SDD', 'Write IEEE paper draft', 'Prepare presentation'], duration: '14 days' },
    { week: 'Week 17', title: 'Deployment & Demo', tasks: ['Final production deploy', 'Stakeholder demo', 'Submit IEEE paper'], duration: '7 days' },
  ],
  difficulty: {
    level: 'High',
    budget: '$1,200 - $2,000',
    teamSize: '3-4 members',
    devTime: '16-17 weeks',
    riskLevel: 'Medium',
    riskScore: 42,
  },
  comparison: [
    { paper: 'Zhang et al. (2023)', approach: 'ResNet-50 CNN', dataset: 'TrashNet (6 classes)', accuracy: '94.3%', limitation: 'Static, single-object only' },
    { paper: 'Kumar et al. (2022)', approach: 'YOLOv5 + IoT', dataset: 'Custom bin dataset', accuracy: '89.1%', limitation: 'No real-time feedback loop' },
    { paper: 'Singh et al. (2024)', approach: 'YOLOv8-nano edge', dataset: 'OpenImages subset', accuracy: '86.7%', limitation: 'No novel-item handling' },
    { paper: 'Okafor et al. (2021)', approach: 'EfficientNet-B0', dataset: 'GarbageNet', accuracy: '91.8%', limitation: 'No deployment architecture' },
    { paper: 'Li et al. (2023)', approach: 'Blockchain rewards', dataset: 'Synthetic events', accuracy: 'N/A', limitation: 'No CV detection of waste type' },
  ],
  patent: {
    probability: 78,
    commercialPotential: 'High',
    startupPotential: 'Strong',
    globalImpact: 'Significant',
    filingAreas: ['AI-based zero-shot waste classification', 'Drone-integrated landfill mapping', 'Federated learning for distributed waste detection', 'Multi-modal sensor fusion for sub-category sorting'],
  },
  recommendations: [
    { id: 'r1', title: 'Improve dataset diversity', detail: 'Your dataset should cover uncontrolled environments — streets, mixed piles, and landfills — not just clean bin-top shots. Collect field data from 3+ municipalities to avoid the single-environment bias found in 4 of 5 analyzed papers.', impact: 'high', icon: 'Database' },
    { id: 'r2', title: 'Use transformers instead of CNN', detail: 'Augment YOLOv8 with a Swin Transformer head for dense, multi-object landfill scenes. CNN-only models lose contextual cues in cluttered imagery — transformers capture long-range dependencies that improve multi-object accuracy.', impact: 'high', icon: 'Brain' },
    { id: 'r3', title: 'Add IoT integration', detail: 'Pair vision detection with weight and fill-level sensors. Multi-modal fusion directly addresses the single-modality limitation identified across the literature and strengthens your novelty claim.', impact: 'medium', icon: 'Cpu' },
    { id: 'r4', title: 'Deploy on edge devices', detail: 'Target NVIDIA Jetson Nano or Coral TPU for on-device inference. This cuts cloud costs, enables offline operation, and is a prerequisite for the federated learning pipeline.', impact: 'medium', icon: 'Rocket' },
    { id: 'r5', title: 'Implement active learning', detail: 'Auto-queue low-confidence detections for human labeling, then retrain incrementally. This keeps the model adaptive to new waste categories without full retraining campaigns.', impact: 'low', icon: 'RefreshCw' },
    { id: 'r6', title: 'Pursue a provisional patent', detail: 'The drone + zero-shot waste detection combination has no prior art in the sampled patent database. File a provisional patent within Week 4 to lock priority before publication.', impact: 'high', icon: 'ShieldCheck' },
  ],
};

const EXAMPLE_IDEAS = [
  'AI-based Smart Waste Management using Computer Vision',
  'Blockchain-enabled Academic Credential Verification System',
  'Real-time Sign Language Translation using Deep Learning',
  ' Federated Learning for Privacy-Preserving Healthcare Diagnosis',
];

export async function analyzeIdea(idea: string, onPhase: (phase: AnalyzerPhase) => void): Promise<AnalyzerResult> {
  const steps: AnalyzerPhase[] = ['search-ieee', 'search-springer', 'search-acm', 'analyzing', 'gaps', 'novelty'];
  for (const step of steps) {
    onPhase(step);
    await delay(700 + Math.random() * 500);
  }
  onPhase('done');
  return { ...RESULT_TEMPLATE, idea };
}

export function getExampleIdeas(): string[] {
  return EXAMPLE_IDEAS;
}

function delay(ms: number): Promise<void> {
  return new Promise((res) => setTimeout(res, ms));
}

export function dedupePapers(papers: ResearchPaper[]): ResearchPaper[] {
  return papers;
}
