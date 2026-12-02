export const profile = {
  name: 'Devender',
  email: 'dev2004.rld@gmail.com',
  location: 'Greater Noida, India',
  github: 'https://github.com/Deven870',
  linkedin: 'https://www.linkedin.com/in/devender-b39447255/',
  credly: 'https://www.credly.com/users/devender.39723b05/badges',
}

export const experiences = [
  {
    period: 'APR 2026 — PRESENT',
    role: 'Developer / AI/ML Engineer',
    company: 'IVPL · Infovirgin Technology Solutions Pvt. Ltd.',
    summary:
      'Developing dashboards and chatbot solutions; fixing bugs and improving application reliability; supporting website visibility, performance, and latency improvements; and contributing to software implementation and applied AI/ML workflows.',
    tags: ['Dashboards', 'Chatbots', 'Web Optimization', 'AI / ML'],
  },
  {
    period: 'AUG 2025 — FEB 2026',
    role: 'Full Stack & AI Developer',
    company: 'Xpedicr Industry',
    summary:
      'Built and maintained REST APIs, React application modules, and ML-backed services across application development and release work.',
    tags: ['REST APIs', 'React', 'Docker', 'AWS'],
  },
  {
    period: 'JUN 2025 — JUL 2025',
    role: 'AI/ML Engineer Intern',
    company: 'Edunet Foundation · AICTE × IBM SkillsBuild',
    summary:
      'Completed a six-week applied AI/ML programme covering data preparation, model training, and a web-facing project workflow.',
    tags: ['Machine Learning', 'Python', 'Model Training'],
  },
]

export const projects = [
  {
    number: '01',
    category: 'TIME-SERIES FORECASTING',
    title: 'Stock Price Prediction with LSTM',
    description:
      'A forecasting workflow using historical market data, preprocessing and normalization, LSTM modeling, prediction visualization, and performance evaluation.',
    stack: ['Python', 'TensorFlow', 'Keras', 'Pandas', 'NumPy'],
    url: 'https://github.com/Deven870/strock-price-sentiment',
    visualLabel: 'FORECASTING WORKFLOW',
    visualSteps: ['HISTORICAL DATA', 'LSTM MODEL', 'EVALUATION'],
    details: {
      overview:
        'Explore a time-series modeling workflow from historical market data through preprocessing, forecasting, and evaluation.',
      highlights: [
        'Prepare and normalize historical stock data.',
        'Train an LSTM model for time-series forecasting.',
        'Visualize predictions and evaluate model output.',
      ],
    },
  },
  {
    number: '02',
    category: 'SAFETY PLATFORM',
    title: 'SafeGuard — Women Safety Platform',
    description:
      'A safety-focused platform for exploring crime hotspots, location-aware safe routes, and emergency SOS workflows.',
    stack: ['Python', 'Flask', 'JavaScript', 'Leaflet', 'OpenStreetMap'],
    url: 'https://github.com/Deven870/women-safety',
    visualLabel: 'LOCATION-AWARE SAFETY',
    visualSteps: ['AREA DATA', 'SAFETY MAP', 'ROUTE PLAN'],
    details: {
      overview:
        'The repository describes a platform centered on location-aware safety information and emergency response workflows.',
      highlights: [
        'Interactive crime mapping and risk visualization.',
        'Safe-route recommendations that account for area risk.',
        'Emergency SOS and location-sharing workflows.',
      ],
    },
  },
  {
    number: '03',
    category: 'DATA VISUALIZATION',
    title: 'Stock Prediction Dashboard',
    description:
      'A companion dashboard for exploring stock-forecasting outputs and model evaluation in a visual analytics workflow.',
    stack: ['Python', 'Jupyter Notebook', 'Matplotlib', 'Pandas', 'TensorFlow'],
    url: 'https://github.com/Deven870/stock-prediction-dashboard',
    visualLabel: 'VISUAL ANALYTICS',
    visualSteps: ['MODEL OUTPUT', 'CHARTS', 'ANALYSIS'],
    details: {
      overview:
        'A visual companion to the stock forecasting work, focused on exploring model outputs and evaluation.',
      highlights: [
        'Present forecast outputs in a dashboard workflow.',
        'Use charts to explore model behavior and evaluation.',
      ],
    },
  },
  {
    number: '04',
    category: 'COMPUTER VISION',
    title: 'Driver Fatigue Detection',
    description:
      'A computer-vision project focused on real-time fatigue monitoring through eye-aspect-ratio signals, yawning cues, and steering-wheel angle analysis.',
    stack: ['Python', 'Computer Vision'],
    visualLabel: 'FATIGUE MONITORING',
    visualSteps: ['VIDEO SIGNAL', 'FATIGUE CUES', 'MONITOR'],
    details: {
      overview:
        'The project explores visual and steering-related signals as inputs to a real-time driver fatigue monitoring workflow.',
      highlights: [
        'Eye Aspect Ratio (EAR) cues.',
        'Yawning detection.',
        'Steering-wheel angle analysis.',
      ],
    },
  },
  {
    number: '05',
    category: 'APPLIED MACHINE LEARNING',
    title: 'SmartDetect — Insurance Claim Fraud Detection',
    description:
      'A machine-learning project exploring insurance-claim records and classification approaches to support further review of suspicious claims.',
    stack: ['Python', 'scikit-learn', 'Pandas', 'NumPy'],
    url: 'https://github.com/Deven870/fraudlent-claim-detection',
    visualLabel: 'CLAIM CLASSIFICATION',
    visualSteps: ['CLAIM DATA', 'CLASSIFIER', 'REVIEW'],
    details: {
      overview:
        'A classification-focused project that explores insurance-claim records to support review of potentially suspicious claims.',
      highlights: [
        'Prepare claim records for model workflows.',
        'Explore classification approaches using scikit-learn.',
      ],
    },
  },
]

export const skillGroups = [
  {
    name: 'PROGRAMMING',
    items: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'Java', 'C#'],
  },
  {
    name: 'FRONTEND',
    items: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    name: 'BACKEND',
    items: ['Node.js', 'Express.js', 'FastAPI', 'Django', 'ASP.NET Core', 'REST APIs'],
  },
  {
    name: 'AI / MACHINE LEARNING',
    items: [
      'TensorFlow',
      'PyTorch',
      'scikit-learn',
      'Pandas',
      'NumPy',
      'Transformers',
      'OpenCV',
      'Deep Learning',
      'Time-Series Forecasting',
    ],
  },
  {
    name: 'DATABASES',
    items: ['SQL Server', 'MongoDB'],
  },
  {
    name: 'TOOLS & PLATFORMS',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel', 'Docker', 'AWS', 'Linux'],
  },
]

export const researchAreas = [
  {
    title: 'Graph Neural Networks for Stock Market Prediction',
    description:
      'Exploring how graph-based relationships could inform stock-market prediction workflows. This is an area of interest, not a publication or completed research claim.',
    tag: 'EXPLORATION',
  },
  {
    title: 'Financial AI',
    description:
      'Applying machine-learning ideas to financial data, forecasting, and analytical tooling.',
    tag: 'DOMAIN',
  },
  {
    title: 'Time-Series Forecasting',
    description:
      'Studying sequence models, historical data preparation, prediction visualization, and evaluation.',
    tag: 'METHOD',
  },
  {
    title: 'Data Science',
    description:
      'Working with data preparation, analysis, and visualization to make machine-learning workflows useful and interpretable.',
    tag: 'PRACTICE',
  },
  {
    title: 'Intelligent Analytics',
    description:
      'Building data-driven interfaces and workflows that make model outputs easier to explore.',
    tag: 'SYSTEMS',
  },
]

export const architectureLayers = [
  {
    id: 'application',
    label: '01 / APPLICATION',
    title: 'Application layer',
    description:
      'A client interface gathers input, supports clear user flows, and presents service results. This is a conceptual reference, not a diagram of a specific project.',
    flow: ['Interface', 'User input', 'API request', 'Result view'],
  },
  {
    id: 'services',
    label: '02 / SERVICES',
    title: 'Service layer',
    description:
      'An API boundary can validate requests, apply business rules, and return predictable responses. The exact design depends on the system.',
    flow: ['API route', 'Validation', 'Business rules', 'Response'],
  },
  {
    id: 'data',
    label: '03 / DATA',
    title: 'Data layer',
    description:
      'Data access patterns connect application services to relational or document stores according to the shape and needs of the data.',
    flow: ['Service query', 'Data access', 'Storage', 'Retrieved data'],
  },
  {
    id: 'intelligence',
    label: '04 / INTELLIGENCE',
    title: 'Applied ML workflow',
    description:
      'A common model workflow prepares input data, runs inference, and evaluates output. Project-specific diagrams are only shown when their architecture is verified.',
    flow: ['Input data', 'Preprocess', 'Model inference', 'Evaluate output'],
  },
  {
    id: 'cloud',
    label: '05 / DELIVERY',
    title: 'Cloud delivery',
    description:
      'A reference delivery path for packaging and releasing an application. It does not claim a particular portfolio project uses this deployment setup.',
    flow: ['Source', 'Build', 'Deploy', 'Monitor'],
  },
]

export const education = [
  {
    period: '2022 — 2026',
    title: 'B.Tech · Computer Science & Engineering (AI/ML)',
    institution: 'IILM University',
  },
]

export const certifications = [
  {
    title: 'Artificial Intelligence',
    issuer: 'Skillsoft · Elite Certificate',
  },
  {
    title: 'Python Concurrent Programming: Multiprocessing',
    issuer: 'Skillsoft · Elite Certificate',
  },
  {
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    issued: 'Jun 19, 2025',
  },
  {
    title: 'Building AI Solutions Using Advanced Algorithms and Open Source Frameworks',
    issuer: 'IBM SkillsBuild',
    issued: 'Jul 17, 2025',
  },
  {
    title: 'Rashtrapati Badge',
    issuer: 'Scouts and Guides',
  },
]

export const commands = [
  { label: 'About', hint: 'Professional introduction', target: 'about' },
  { label: 'Experience', hint: 'Career timeline', target: 'experience' },
  { label: 'Projects', hint: 'Selected work', target: 'projects' },
  { label: 'Skills', hint: 'Technical toolkit', target: 'skills' },
  { label: 'Research', hint: 'Areas of technical exploration', target: 'research' },
  { label: 'Architecture', hint: 'Conceptual system layers', target: 'architecture' },
  { label: 'Certifications', hint: 'Education and credentials', target: 'education' },
  { label: 'Contact', hint: 'Get in touch', target: 'contact' },
  { label: 'Open terminal', hint: 'Run portfolio commands', action: 'terminal' },
]

export const terminalCommands = [
  'help',
  'about',
  'experience',
  'skills',
  'research',
  'projects',
  'github',
  'education',
  'certifications',
  'contact',
  'date',
  'clear',
]
