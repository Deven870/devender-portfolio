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
    role: 'AI/ML Intern',
    company: 'Infovirgin Technology Solutions Pvt. Ltd.',
    summary:
      'Contributing to full-stack engineering and applied AI/ML workflows, including software features and intelligent application workflows.',
    tags: ['Full-stack', 'Python', 'AI / ML'],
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
    category: 'COMPUTER VISION',
    title: 'Women Safety Analysis and Intelligent Threat Protection',
    description:
      'A real-time computer-vision prototype using OpenCV and MediaPipe for video analysis, with DeepFace-based facial analysis and automated distress-alert workflows.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'DeepFace', 'NumPy'],
    url: 'https://github.com/Deven870/women-safety',
  },
  {
    number: '02',
    category: 'DEEP LEARNING',
    title: 'Stock Price Prediction Using LSTM Neural Networks',
    description:
      'A time-series forecasting workflow using historical stock data, preprocessing and normalization, LSTM modeling, and performance evaluation.',
    stack: ['Python', 'TensorFlow', 'Keras', 'scikit-learn', 'Pandas'],
    url: 'https://github.com/Deven870/strock-price-sentiment',
  },
  {
    number: '03',
    category: 'APPLIED MACHINE LEARNING',
    title: 'SmartDetect — Fraudulent Insurance Claim Detection',
    description:
      'A machine-learning project exploring insurance-claim records and classification approaches to support further review of suspicious claims.',
    stack: ['Python', 'scikit-learn', 'Pandas', 'NumPy'],
    url: 'https://github.com/Deven870/fraudlent-claim-detection',
  },
  {
    number: '04',
    category: 'DATA VISUALIZATION',
    title: 'Stock Price Prediction Dashboard',
    description:
      'A companion dashboard for exploring stock-forecasting outputs and model evaluation in a visual analytics workflow.',
    stack: ['Python', 'Jupyter Notebook', 'Matplotlib', 'Pandas', 'TensorFlow'],
    url: 'https://github.com/Deven870/stock-prediction-dashboard',
  },
  {
    number: '05',
    category: 'PREDICTIVE ANALYTICS',
    title: 'Employee Salary Prediction',
    description:
      'A regression workflow for exploring salary estimates from structured employee data, including preprocessing and model evaluation.',
    stack: ['Python', 'scikit-learn', 'Jupyter', 'Pandas', 'NumPy'],
    url: 'https://github.com/Deven870/Employee-salary-prediction',
  },
]

export const skillGroups = [
  {
    name: 'LANGUAGES',
    items: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'Java', 'C#'],
  },
  {
    name: 'BACKEND & WEB',
    items: ['FastAPI', 'Django', 'Node.js', 'ASP.NET Core', 'REST APIs', 'React'],
  },
  {
    name: 'AI / MACHINE LEARNING',
    items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Transformers', 'OpenCV', 'Pandas'],
  },
  {
    name: 'PLATFORM & DATA',
    items: ['Docker', 'AWS', 'MongoDB', 'SQL Server', 'Git', 'Linux'],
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
]

export const commands = [
  { label: 'About', hint: 'Professional introduction', target: 'about' },
  { label: 'Experience', hint: 'Career timeline', target: 'experience' },
  { label: 'Projects', hint: 'Selected work', target: 'projects' },
  { label: 'Skills', hint: 'Technical toolkit', target: 'skills' },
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
  'projects',
  'github',
  'education',
  'certifications',
  'contact',
  'date',
  'clear',
]
