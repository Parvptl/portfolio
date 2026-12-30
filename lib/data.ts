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
    title: 'Hesor',
    subtitle: 'PPG Vital-Sign Monitoring',
    description:
      'Real-time PPG monitoring for clinicians — an Expo app streaming a 500 Hz waveform off an HC-05 sensor over Bluetooth SPP, paired with a FastAPI service that classifies blood pressure from each 5-second block.',
    tags: ['React Native', 'TypeScript', 'FastAPI', 'SciPy'],
    metrics: '60 FPS stable',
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
    period: 'Oct 2026 – Present',
    location: 'Remote',
    highlights: [
      'Contract role on an audit workstream, coordinating with the project team across time zones.',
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
    role: 'Project Intern — Hesor, PPG Vital-Sign Monitoring',
    period: 'Apr 2026 – Present',
    location: 'Palakkad, Kerala',
    highlights: [
      'Lifted the blood-pressure classification path out of a PyQt5 research app into a standalone FastAPI service, loading the model once at startup and validating each request with Pydantic so malformed or mismatched IR/RED blocks are rejected before they reach inference.',
      'Rebuilt the inference stage to resample every 5-second block from 500 Hz to 125 Hz, run Chebyshev filtering and peak-onset feature extraction, and return a three-class result (Hypotension / Normotension / Hypertension) with a finger-detection gate that skips blocks instead of guessing.',
      'Wrote a parity harness that replays identical inputs through both the new service and the original research implementation, so the migration could be proven numerically equivalent rather than assumed correct.',
      'Built the Expo/React Native client that streams PPG at 500 Hz from an HC-05 sensor over Bluetooth Classic SPP through a custom Kotlin RFCOMM native module, buffering samples in refs and flushing to React state at 10 Hz to hold 60 FPS on the live waveform charts.',
      'Implemented the TypeScript signal-processing layer end to end — DC removal, bandpass filtering, AMDF peak detection, and the derived metrics (pulse rate, SpO₂, perfusion index, signal quality, rhythm classification, and HRV: MeanPP, SDPP, RMSSD, pPP50).',
      'Extended the dashboard with longitudinal trend charts and environmental context (weather and AQI) so readings can be interpreted against the conditions they were taken in.',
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
      "Led end-to-end execution of IIT Palakkad's techno-cultural fest, working with the heads of 12 departments. Campus footfall grew from 1,000 to 3,000+ students, the highest since the fest began in 2019, with 7–8 million social media views.",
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
    category: 'Libraries & Tools',
    items: ['PyTorch', 'Scikit-Learn', 'Pandas', 'NumPy', 'Jupyter', 'Git & GitHub'],
  },
  {
    category: 'Backend & Systems',
    items: ['FastAPI', 'Docker', 'OpenCV', 'REST API Design', 'Pydantic'],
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
