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

export interface SmallProject {
  title: string
  description: string
  url: string
}

export interface Education {
  school: string
  degree: string
  period: string
  grade: string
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
      'Finds fire and smoke in CCTV footage. At night, headlights and wet roads look like flames, so our team of three retrained the detector in stages and measured false positives on 6,275 held-out traffic-camera images. An alert is raised only after three detections within four seconds.',
    tags: ['Python', 'PyTorch', 'YOLO26', 'OpenCV'],
    metrics: '17.9% → 0.27% false positives',
    url: 'https://github.com/Parvptl/FireWatch_AI',
  },
  {
    title: 'DualForensics',
    subtitle: 'Deepfake Detection System',
    description:
      'Checks whether a video is a deepfake, and returns heatmaps and per-frame scores so you can see what drove the verdict. On an outside dataset it had never seen, it flagged 44 of 53 deepfakes without retraining. Built in a team of four.',
    tags: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'Docker'],
    metrics: '0.979 AUC on held-out videos',
    url: 'https://github.com/Parvptl/deep-fake-detection',
    liveUrl: 'https://deepfake.parvpatel.me',
  },
  {
    title: "Parkinson's Subtype Prediction",
    subtitle: 'Clinical Time-Series Modelling',
    description:
      "Uses the visit histories of 1,080 patients to predict their Parkinson's motor subtype at the next visit, with a hidden Markov model of just 14 parameters. Joint work with three co-authors, presented as a poster at the CARE Conference 2026.",
    tags: ['Python', 'Hidden Markov Models', 'Statistical Modelling'],
    metrics: '83.7% accuracy on unseen patients',
    url: 'https://github.com/Parvptl/ppmi-subtype-progression',
  },
  {
    title: 'PranaSense',
    subtitle: 'PPG Vital-Sign Monitoring',
    description:
      "A mobile app that reads a pulse sensor over Bluetooth and shows pulse rate, SpO₂, heart-rate variability and signal quality live. The lab's blood-pressure classifier runs on the phone, so it works offline.",
    tags: ['React Native', 'TypeScript', 'Bluetooth', 'On-device ML'],
    metrics: '500 Hz live PPG',
    // No public repo: IIT Palakkad internship work.
  },
  {
    title: 'Financial Sentiment Forecasting',
    subtitle: 'Entity-Aware Transformer Pipeline',
    description:
      'Fine-tunes DeBERTa-v3 to judge each company in Indian financial news separately, using more than 25,000 examples. We also tested whether that sentiment predicts stock returns. It barely does (best ROC-AUC about 0.52), and we reported that. Joint work with Dev Mittal.',
    tags: ['Python', 'PyTorch', 'DeBERTa-v3', 'XGBoost', 'LightGBM'],
    metrics: '92.5% sentiment accuracy',
    url: 'https://github.com/Parvptl/Financial_Sentiment_Forecasting',
  },
  {
    title: 'Max-Flow Hub',
    subtitle: 'Network Flow Visualizer',
    description:
      'Watch Ford-Fulkerson, Edmonds-Karp and Push-Relabel run step by step on graphs you draw yourself. All three algorithms are written from scratch and animated with D3.js.',
    tags: ['JavaScript', 'D3.js', 'Tailwind'],
    metrics: '3 algorithms, step by step',
    url: 'https://github.com/Parvptl/maxflow_visualizer',
    liveUrl: 'https://flow.parvpatel.me',
  },
]

export const moreProjects: SmallProject[] = [
  {
    title: 'VitalScan',
    description:
      'Estimates pulse rate from a 30-second fingertip video taken on a phone. Research prototype.',
    url: 'https://github.com/Parvptl/vitalscan',
  },
  {
    title: 'red_ppg',
    description:
      'An ESP32 pulse oximeter, from the firmware to the monitoring website. Research prototype.',
    url: 'https://github.com/Parvptl/red_ppg',
  },
  {
    title: 'SHAP and LIME Sensitivity',
    description:
      "How binning one numerical feature changes a model's explanations while the model stays fixed. Two-person project.",
    url: 'https://github.com/Parvptl/shap-lime-representation-sensitivity',
  },
  {
    title: 'NEXUS',
    description:
      'A Streamlit dashboard over 100,000+ e-commerce transactions: sales trends, market basket analysis and customer segments.',
    url: 'https://github.com/Parvptl/E_Commerce_Analytics',
  },
  {
    title: 'FinTrack',
    description:
      'Investment tracking on Flask and PostgreSQL, with separate roles for admins, advisors and users.',
    url: 'https://github.com/Parvptl/Fintrack_Db',
  },
]

export const education: Education = {
  school: 'Indian Institute of Technology Palakkad',
  degree: 'B.Tech in Data Science and Engineering',
  period: 'Jul 2023 – Jun 2027',
  grade: 'CGPA 8.42/10',
}

export const experience: Experience[] = [
  {
    company: 'Vehant Technologies',
    role: 'Incoming Intern, Software Department',
    period: 'Jan 2027 – Jun 2027',
    location: 'Kochi, Kerala',
    highlights: [
      "This internship also counts as my Bachelor's Project at IIT Palakkad.",
    ],
  },
  {
    company: 'Mercor',
    role: 'Expert Project Manager (Contract)',
    period: 'Oct 2026 – Dec 2026',
    location: 'Remote',
    highlights: [
      'Ran fraud audits on AI-evaluation programme cases and kept daily audit and fraud-flag counts.',
      'Reconciled audit records with programme reports, working with reviewers and leads across time zones.',
    ],
  },
  {
    company: 'Accenture',
    role: 'Advanced Engineering Hub Intern',
    period: 'May 2026 – Jul 2026',
    location: 'Bengaluru',
    highlights: [
      'Developed explainable ML workflows that score identity risk from access and behavioural signals, for an enterprise Identity & Access Management (IAM) product.',
      'Engineered the risk-scoring features and benchmarked XGBoost against LightGBM.',
    ],
  },
  {
    company: 'IIT Palakkad',
    role: 'Project Intern, Product & Application Development (PranaSense)',
    period: 'Apr 2026 – Present',
    location: 'Palakkad, Kerala',
    highlights: [
      'Built a mobile app that reads a pulse sensor over Bluetooth at 500 Hz and shows pulse rate, SpO₂, heart-rate variability and signal quality live.',
      "Moved the lab's existing blood-pressure classifier onto the phone, so it works offline.",
      'Prototyped VitalScan, which estimates pulse rate from a 30-second fingertip video.',
    ],
  },
]

export const leadership: Leadership[] = [
  {
    title: 'Convener, The Integral Cup',
    period: 'Nov 2025 – May 2026',
    description:
      'Led a team of 10 running a national academic competition for 2,000+ participants at 26+ centres, including IITs, BITS, IIITs, IISc and ISI. Managed a budget of around ₹5 lakh, logistics and vendors.',
  },
  {
    title: 'Fest Coordinator, Petrichor (IIT Palakkad)',
    period: 'Apr 2025 – Apr 2026',
    description:
      "Coordinated 12 department heads across 15+ teams for the institute's techno-cultural fest. Footfall grew from 1,000 to 3,000+ and workshop participation from 500 to 1,000+, both the highest since the fest began in 2019, with 7M+ social media views.",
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
      'XGBoost',
      'LightGBM',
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
    items: ['PyTorch', 'Scikit-Learn', 'Hugging Face', 'Pandas', 'NumPy', 'Jupyter', 'Git & GitHub'],
  },
  {
    category: 'Backend & Systems',
    items: ['FastAPI', 'Docker', 'REST API Design', 'Pydantic', 'PostgreSQL'],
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
    description: 'One of 3,000 selected from 134,421 applicants (top 2.2%).',
  },
  {
    title: 'Inter IIT Tech Meet 15.0: Silver Medal',
    description:
      'LPL Financial challenge, IIT Guwahati. Built Kairos, which weighs transition costs, US taxes and retirement projections to recommend switch, stay or review.',
  },
  {
    title: 'Inter IIT Tech Meet 14.0: 4th Nationally',
    description:
      'Genuity IO challenge. Built a GAN that generates synthetic tabular data while preserving its topology.',
  },
  {
    title: 'Flipkart GRiD 8.0: Semi-Finalist',
    description: "Reached the semi-finals of Flipkart's national engineering challenge.",
  },
  {
    title: 'Ascent (Synapse) Hackathon: Finalist',
    description: 'Finalist at the hackathon organised by Scaler School of Technology.',
  },
  {
    title: '500+ Problems Solved on LeetCode',
    description:
      'Mostly data structures, graphs and dynamic programming. Profile: leetcode.com/u/parv_ptl',
  },
]
