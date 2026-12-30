export interface Project {
  title: string
  subtitle: string
  description: string
  tags: string[]
  metrics: string
  /** Source repo. Omitted for projects with no public repo. */
  url?: string
  /** Deployed demo, when there is one. */
  liveUrl?: string
}

export interface Experience {
  company: string
  role: string
  period: string
  location?: string
  highlights: string[]
}

export interface Leadership {
  title: string
  period: string
  description: string
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface Achievement {
  title: string
  description: string
}

export const projects: Project[] = [
  {
    title: 'FireWatch-AI',
    subtitle: 'Fire & Smoke Detection',
    description:
      'A YOLO26n detector and video-alert pipeline built in a team of three. Staged retraining cut false positives on 6,275 held-out traffic-CCTV images from 17.9% to 0.27%; an alert is raised only after three detections within four seconds.',
    tags: ['Python', 'PyTorch', 'YOLO26', 'OpenCV'],
    metrics: '17.9% → 0.27% false positives',
    url: 'https://github.com/Parvptl/FireWatch_AI',
  },
  {
    title: 'DualForensics',
    subtitle: 'Deepfake Detection System',
    description:
      'A video processing pipeline that turned ~7,000 raw videos into ~112,000 cropped faces, with a JSON manifest so interrupted runs resume instead of reprocessing from scratch, served as a Dockerized FastAPI model.',
    tags: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'Docker'],
    metrics: 'AUC 0.9787',
    url: 'https://github.com/Parvptl/deep-fake-detection',
    liveUrl: 'https://deepfake.parvpatel.me',
  },
  {
    title: 'PranaSense',
    subtitle: 'PPG Vital-Sign Monitoring',
    description:
      'A mobile app for a PPG-based monitoring system, capturing sensor data over Bluetooth at 500 Hz and showing pulse rate, SpO₂, heart-rate variability, and signal quality in real time, with on-device blood-pressure classification.',
    tags: ['React Native', 'TypeScript', 'Bluetooth', 'On-device ML'],
    metrics: '500 Hz live PPG',
    // No public repo — IIT Palakkad internship work.
  },
  {
    title: 'Financial Sentiment Forecasting',
    subtitle: 'Entity-Aware Transformer Pipeline',
    description:
      'An end-to-end pipeline over 25K+ entity-level news instances, fine-tuning DeBERTa-v3 for aspect-based sentiment and feeding leakage-safe temporal features into 6+ downstream return forecasting models.',
    tags: ['Python', 'PyTorch', 'Transformers', 'XGBoost', 'LightGBM'],
    metrics: '92.43% macro-F1',
    url: 'https://github.com/Parvptl/Financial_Sentiment_Forecasting',
  },
  {
    title: 'Max-Flow Hub',
    subtitle: 'Network Flow Visualizer',
    description:
      'Three max-flow algorithms implemented from scratch with D3.js animation demonstrating Ford-Fulkerson, Edmonds-Karp, and Push-Relabel.',
    tags: ['JavaScript', 'D3.js', 'Tailwind'],
    metrics: 'Live visualizer',
    url: 'https://github.com/Parvptl/maxflow_visualizer',
    liveUrl: 'https://flow.parvpatel.me',
  },
  {
    title: 'NEXUS',
    subtitle: 'E-Commerce Analytics Platform',
    description:
      'ML analytics pipeline processing 100K+ transactions with statistical inference, market basket analysis, and customer segmentation.',
    tags: ['Python', 'Streamlit', 'Scikit-Learn'],
    metrics: '80% time savings',
    url: 'https://github.com/Parvptl/E_Commerce_Analytics',
  },
  {
    title: 'FinTrack',
    subtitle: 'Investment Management System',
    description:
      'Full-stack portfolio management system with normalized PostgreSQL schema and role-based access control.',
    tags: ['Flask', 'PostgreSQL', 'JavaScript'],
    metrics: 'ACID compliant',
    url: 'https://github.com/Parvptl/Fintrack_Db',
  },
]

export const experience: Experience[] = [
  {
    company: 'Vehant Technologies',
    role: 'Incoming Intern, Software Department',
    period: 'Jan 2027 – Jun 2027',
    location: 'Kochi, Kerala',
    highlights: [
      "Five-month internship that also counts as my Bachelor's Project at IIT Palakkad.",
    ],
  },
  {
    company: 'Mercor',
    role: 'Expert Project Manager (Contract)',
    period: 'Oct 2026 – Dec 2026',
    location: 'Remote',
    highlights: [
      'Conducted fraud audits on AI-evaluation programme cases and maintained daily audit and fraud-flag counts across a changing queue.',
      'Reconciled audit records with programme reports and coordinated with reviewers and leads across time zones.',
    ],
  },
  {
    company: 'Accenture',
    role: 'Advanced Engineering Hub Intern',
    period: 'May 2026 – Jul 2026',
    location: 'Bengaluru',
    highlights: [
      'Contributed to the development of an enterprise Identity & Access Management (IAM) solution by implementing explainable machine learning pipelines for identity risk scoring and access governance.',
      'Engineered risk-scoring features and benchmarked ensemble models (XGBoost, LightGBM) to improve identity risk classification accuracy, applying feature engineering and model explainability techniques from prior transformer-based forecasting work.',
    ],
  },
  {
    company: 'IIT Palakkad',
    role: 'Project Intern, Product & Application Development — PranaSense',
    period: 'Apr 2026 – Present',
    location: 'Palakkad, Kerala',
    highlights: [
      'Delivered a mobile application for a PPG-based monitoring system, capturing sensor data over Bluetooth at 500 Hz and displaying pulse rate, SpO₂, heart-rate variability, and signal quality in real time.',
      'Integrated an existing blood-pressure classification model for on-device, offline inference.',
      'Prototyped VitalScan, a camera-based application that estimates pulse rate from 30-second fingertip videos.',
    ],
  },
]

export const leadership: Leadership[] = [
  {
    title: 'Convener — The Integral Cup',
    period: 'Nov 2025 – May 2026',
    description:
      'Led cross-functional teams to execute a national-level academic competition with 2,000+ participants across 26+ centres (IITs, BITS, IIITs, IISc, ISI), managing a team of around 10, a budget of around ₹5 lakh, logistics, and vendors.',
  },
  {
    title: 'Fest Coordinator — Petrichor, IIT Palakkad',
    period: 'Apr 2025 – Apr 2026',
    description:
      "Led end-to-end execution of IIT Palakkad's techno-cultural fest, coordinating 12 department heads across 15+ teams. Footfall grew from 1,000 to 3,000+ and workshop participation from 500 to 1,000+, both the highest since the fest began in 2019, with 7M+ social media views.",
  },
]

export const skills: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Python', 'Java', 'SQL', 'C++', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'ML & Deep Learning',
    items: [
      'CNNs',
      'Transformers',
      'Attention Mechanisms',
      'Ensemble Methods',
      'Feature Engineering',
      'Hyperparameter Tuning',
      'Statistical Inference',
      'PCA',
    ],
  },
  {
    category: 'Computer Vision',
    items: ['OpenCV', 'YOLO', 'Object Detection', 'Image & Video Processing', 'Grad-CAM'],
  },
  {
    category: 'Libraries & Tools',
    items: ['PyTorch', 'Scikit-Learn', 'Pandas', 'NumPy', 'Jupyter', 'Git & GitHub'],
  },
  {
    category: 'Backend & Systems',
    items: ['FastAPI', 'Docker', 'REST API Design', 'Pydantic'],
  },
  {
    category: 'Mobile',
    items: ['React Native', 'Expo', 'Bluetooth SPP / BLE'],
  },
  {
    category: 'CS Fundamentals',
    items: [
      'Data Structures & Algorithms',
      'Dynamic Programming',
      'Operating Systems',
      'Database Management Systems',
    ],
  },
]

export const achievements: Achievement[] = [
  {
    title: 'Amazon ML Summer School 2026',
    description:
      'Selected among 3,000 of 134,421 applicants (top 2.2%) through a multi-stage process covering resume screening, statement of purpose, and an online assessment.',
  },
  {
    title: 'Inter IIT Tech Meet 15.0 — Silver Medal',
    description:
      'LPL Financial challenge, IIT Guwahati. Built Kairos, a fintech tool weighing transition costs, US taxes, and retirement projections to recommend switch, stay, or review.',
  },
  {
    title: 'Inter IIT Tech Meet 14.0 — 4th Nationally',
    description:
      'Secured 4th place in the Genuity IO Challenge, building a GAN-based synthetic tabular data generator with topology-preserving losses.',
  },
  {
    title: 'Flipkart GRiD 8.0 — Semi Finalist',
    description: "Advanced to the semi-final round of Flipkart's national engineering challenge.",
  },
  {
    title: 'Ascent (Synapse) Hackathon — Finalist',
    description: 'Finalist at the hackathon organised by Scaler School of Technology.',
  },
  {
    title: '500+ Problems Solved on LeetCode',
    description:
      'Consistent problem solving across data structures, graphs, and dynamic programming — leetcode.com/u/parv_ptl',
  },
]
