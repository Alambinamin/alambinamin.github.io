export const PROFILE = {
  name: 'Md. Nurul Alam',
  handle: 'reaz',
  roleTitle: 'Junior System Support Engineer',
  company: 'Data Edge Limited',
  location: 'Dhaka, Bangladesh',
  hometown: 'Chittagong, Bangladesh',
  email: 'nurulalamreaz@gmail.com',
  corporateEmail: 'nurul.alam@data-edge.com',
  phone: '+8801833320805',
  cvUrl: '/assets/Reaz_CV.pdf',
  avatarUrl: '/assets/profile.jpg',
  roles: [
    'Junior System Support Engineer',
    'HPE Enterprise & Data Center Ops',
    'Computer Security & Network Defense',
    'Full-Stack TypeScript & AI Systems',
  ],
  headline: 'Engineering resilient enterprise systems, defense tooling, and full-stack software.',
  summary:
    'B.Sc. CSE graduate serving as a Junior System Support Engineer at Data Edge Limited in Dhaka — installing, deploying, maintaining, and troubleshooting HPE Enterprise systems for corporate and banking data centers, while shipping security tools and production full-stack platforms.',
  overviewMetrics: [
    { value: 'HPE DC', label: 'ENTERPRISE DEPLOYMENT', detail: 'Corporate & Bank Data Centers' },
    { value: '9', label: 'ENGINEERED SYSTEMS', detail: 'ERP, NIDS, AI Agents & Web' },
    { value: '1,000+', label: 'ALGORITHMS SOLVED', detail: 'Codeforces · LeetCode · AtCoder' },
    { value: 'Aug 2026', label: 'B.SC. CSE GRADUATE', detail: 'IIUC · Security & Full-Stack' },
  ],
  corePillars: [
    {
      id: 'enterprise',
      title: 'Enterprise Systems & Data Centers',
      tag: 'Production Ops',
      summary:
        'Hands-on installation, commissioning, preventive maintenance, and troubleshooting of HPE Enterprise hardware and Linux/Windows environments for high-availability corporate and banking data centers.',
      highlights: ['HPE Enterprise Systems', 'Bank & Corporate DCs', 'Ubuntu Linux Admin', 'LAN/Switch Diagnostics'],
    },
    {
      id: 'security',
      title: 'Network Defense & Security Tooling',
      tag: 'Threat Analysis',
      summary:
        'Packet-level inspection, intrusion detection pipelines, and vulnerability assessment workflows grounded in Scapy, Wireshark, Nmap, Burp Suite, Metasploit, and ML anomaly classifiers.',
      highlights: ['Real-Time NIDS', 'Wireshark & Nmap', 'Burp Suite & Metasploit', 'DNS & DDoS Telemetry'],
    },
    {
      id: 'fullstack',
      title: 'Full-Stack Platforms & AI Agents',
      tag: 'Software Delivery',
      summary:
        'End-to-end TypeScript/React web systems, auditable PostgreSQL/Drizzle backends, bilingual platforms, and tool-driven Google Gemini ADK agents backed by automated test suites.',
      highlights: ['React 19 & TypeScript', 'Express & PostgreSQL', 'Supabase & Drizzle ORM', 'Gemini ADK & n8n'],
    },
  ],
  aboutParagraphs: [
    'I am a Computer Science and Engineering graduate from International Islamic University Chittagong (August 2026), currently working as a Junior System Support Engineer at Data Edge Limited in Dhaka.',
    'In my current role, I install, deploy, maintain, and troubleshoot HPE Enterprise systems for corporate companies and banking data centers — operating between the Baridhara Corporate Office and my permanent workstation at the Motijheel Office.',
    'Before Data Edge Limited, I worked in IT Support at PC Tech in Noakhali diagnosing hardware, OS, driver, and LAN/Wi-Fi faults. Across software projects, I ship full-stack TypeScript ERPs (Mipro ERP), Scapy/ML intrusion detection systems, bilingual React platforms, and Google Gemini AI agents.',
  ],
  facts: [
    { label: 'CURRENT ROLE', value: 'Junior System Support Engineer' },
    { label: 'EMPLOYER', value: 'Data Edge Limited, Dhaka' },
    { label: 'OFFICES', value: 'Baridhara Corp · Motijheel' },
    { label: 'GRADUATION', value: 'B.Sc. CSE, IIUC — Aug 2026' },
    { label: 'CORP EMAIL', value: 'nurul.alam@data-edge.com' },
    { label: 'EMAIL', value: 'nurulalamreaz@gmail.com' },
    { label: 'STATUS', value: 'Active · Data Center & Software', accent: true },
  ],
  socials: [
    { label: 'GitHub', url: 'https://github.com/Alambinamin' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/md-nurul-alam-bb54b0287/' },
    { label: 'LeetCode', url: 'https://leetcode.com/u/Alambinamin/' },
    { label: 'Codeforces', url: 'https://codeforces.com/profile/Alambinamin' },
    { label: 'Kaggle', url: 'https://www.kaggle.com/alambinamin' },
  ],
};

export const TERMINAL_VIEWS = {
  whoami: {
    cmd: 'whoami --verbose',
    lines: [
      { kind: 'open', text: 'Md. Nurul Alam (reaz)' },
      { kind: 'dim', text: 'Role     : Junior System Support Engineer @ Data Edge Limited' },
      { kind: 'dim', text: 'Mission  : HPE Enterprise deployment & support for corporate & bank DCs' },
      { kind: 'dim', text: 'Offices  : Baridhara Corporate Office · Motijheel Workstation (Dhaka)' },
      { kind: 'dim', text: 'Degree   : B.Sc. in CSE, IIUC (Graduated August 2026)' },
      { kind: 'head', text: 'ROUTE     MODULE              DESCRIPTION' },
      { kind: 'open', text: '/experience   career-dossier  Data Edge Ltd, PC Tech, IIUC, Certs', to: '/experience' },
      { kind: 'open', text: '/projects     case-studies    9 deep-dives incl. Mipro ERP & NIDS', to: '/projects' },
      { kind: 'open', text: '/skills       systems-lab     Enterprise HW, SecOps, Full-Stack & CP', to: '/skills' },
    ],
  },
  'hpe-ops': {
    cmd: 'systemctl status data-edge-ops.service',
    lines: [
      { kind: 'open', text: '● data-edge-ops.service — HPE Enterprise Systems Support' },
      { kind: 'dim', text: '  Employer : Data Edge Limited (11/2026 – Present)' },
      { kind: 'dim', text: '  Clients  : Corporate Enterprises & Banking Data Centers' },
      { kind: 'head', text: 'OPERATIONAL WORKFLOW:' },
      { kind: 'open', text: '  [1] Install   -> Rack, hardware & HPE Enterprise system setup' },
      { kind: 'open', text: '  [2] Deploy    -> OS, firmware, network & production cutover' },
      { kind: 'open', text: '  [3] Maintain  -> Health checks, preventive diagnostics & logs' },
      { kind: 'open', text: '  [4] Support   -> Rapid fault isolation & L1/L2 escalation' },
    ],
  },
  'security-lab': {
    cmd: 'cat /etc/nids/pipeline.conf',
    lines: [
      { kind: 'head', text: 'FLAGSHIP SECURITY & ERP TELEMETRY' },
      { kind: 'open', text: '  NIDS      : Scapy packet capture -> ML classifier -> Ubuntu UI' },
      { kind: 'open', text: '  Mipro ERP : React 19 + Express + Drizzle ORM + PostgreSQL' },
      { kind: 'open', text: '  Spam NLP  : TensorFlow BiLSTM(64/32) -> 98.93% test accuracy' },
      { kind: 'open', text: '  AI Agents : Gemini ADK planner + SerpApi/Trading/Weather tools' },
    ],
  },
  stack: {
    cmd: 'nmap -sV --script=capabilities localhost',
    lines: [
      { kind: 'head', text: 'LAYER          PRIMARY TOOLS' },
      { kind: 'open', text: 'Enterprise/DC  HPE Enterprise, Ubuntu Linux, VMware, VirtualBox' },
      { kind: 'open', text: 'Security       Wireshark, Nmap, Burp Suite, Metasploit, Kali, Scapy' },
      { kind: 'open', text: 'Full-Stack     TypeScript, React 19, Next.js, Express, Drizzle, Supabase' },
      { kind: 'open', text: 'AI & Data      Gemini ADK, TensorFlow, Scikit-learn, Power BI, n8n' },
    ],
  },
};

export const EXPERIENCE = [
  {
    company: 'Data Edge Limited',
    location: 'Dhaka, Bangladesh — Baridhara Corporate Office & Motijheel Office',
    role: 'Junior System Support Engineer',
    period: '11/2026 – Present',
    current: true,
    scope: 'HPE Enterprise Systems · Corporate & Banking Data Centers',
    pillars: [
      {
        title: 'Installation & Deployment',
        detail: 'Install, configure, and commission HPE Enterprise hardware and server systems tailored for corporate clients and banking data center environments.',
      },
      {
        title: 'Maintenance & Reliability',
        detail: 'Execute proactive system maintenance, firmware/environment checks, and operational monitoring to keep production enterprise workloads healthy.',
      },
      {
        title: 'Troubleshooting & Support',
        detail: 'Diagnose hardware, OS, and infrastructure incidents across client sites and provide day-to-day support from the Baridhara Corporate Office and permanent Motijheel workstation.',
      },
    ],
    tools: ['HPE Enterprise Systems', 'Data Center Operations', 'Linux / Server OS', 'Hardware Diagnostics', 'Client Support'],
  },
  {
    company: 'PC Tech',
    location: 'Sebarhat, Senbag, Noakhali',
    role: 'IT Support',
    period: '08/2026 – 11/2026',
    current: false,
    scope: 'Endpoint Hardware, OS Provisioning & LAN/Wi-Fi Support',
    pillars: [
      {
        title: 'Provisioning & Maintenance',
        detail: 'Installed, configured, maintained, and troubleshot desktops, laptops, printers, scanners, operating systems, applications, and drivers for customers.',
      },
      {
        title: 'Remote & On-Site Diagnostics',
        detail: 'Resolved hardware, OS, driver, and peripheral faults efficiently through both remote support sessions and on-site service.',
      },
      {
        title: 'Network Connectivity & Asset Logs',
        detail: 'Maintained LAN, Wi-Fi, and internet uptime across routers, switches, and access points while keeping accurate records of IT assets, repairs, and maintenance.',
      },
    ],
    tools: ['Windows & Drivers', 'Routers & Switches', 'Access Points', 'Hardware Repair', 'IT Asset Tracking'],
  },
];

export const EDUCATION = {
  institution: 'International Islamic University Chittagong (IIUC)',
  degree: 'B.Sc. in Computer Science and Engineering',
  period: 'Graduated August 2026',
  location: 'Chittagong, Bangladesh',
  coursework: [
    'Algorithms & Data Structures',
    'Computer Networks',
    'Computer Security',
    'Machine Learning',
    'Databases',
    'Software Engineering',
    'Web Development',
    'Object-Oriented Programming',
  ],
};

export const LEADERSHIP_AND_CERTS = [
  {
    type: 'Leadership',
    org: 'IIUC Competitive Programming Society',
    role: 'Bootcamp Coordinator',
    period: '02/2025 – 08/2025',
    desc: 'Coordinated a 6-month algorithmic training bootcamp — managing instructor logistics, organizing rated/junior programming contests, and curating digital learning resources.',
  },
  {
    type: 'Leadership',
    org: 'Service for Humanity',
    role: 'Founding Member',
    period: '12/2019 – Present',
    desc: 'Co-founded a community-run volunteer initiative in Bangladesh; lead digital infrastructure, bilingual web presence, and volunteer aid coordination.',
  },
  {
    type: 'Certification',
    org: 'Flutter Android App Development Certification',
    role: 'CUET, under EDGE — Bangladesh Computer Council',
    period: '08/2024 – 12/2024',
    desc: 'Hands-on cross-platform mobile engineering with Flutter and Dart covering responsive UI architecture, state management, and REST API integration.',
  },
  {
    type: 'Certification',
    org: 'Power BI Data Analytics Course',
    role: '3-Month Intensive Program',
    period: 'Completed',
    desc: 'Structured relational data modeling, DAX calculations, and interactive operational KPI reporting dashboards.',
  },
];

export const SKILL_DOMAINS = [
  {
    id: 'systems',
    name: 'Systems & Infrastructure',
    tagline: 'Enterprise hardware, data center operations, and Linux administration.',
    items: [
      { name: 'HPE Enterprise Systems', context: 'Installation, deployment & data center support at Data Edge Limited' },
      { name: 'Linux (Ubuntu Admin)', context: 'Daily driver & server administration since 2022' },
      { name: 'Data Center Networking', context: 'LAN, switches, routers, access points & connectivity fault isolation' },
      { name: 'Virtualization', context: 'VMware & VirtualBox lab environments for multi-host testing' },
      { name: 'Windows & Hardware Diagnostics', context: 'OS provisioning, driver remediation & peripheral lifecycle tracking' },
    ],
  },
  {
    id: 'security',
    name: 'Security & Networking',
    tagline: 'Packet inspection, intrusion detection, and offensive/defensive lab tooling.',
    items: [
      { name: 'Wireshark & Traffic Analysis', context: 'Deep packet inspection & anomalous flow triage' },
      { name: 'Scapy & NIDS Pipelines', context: 'Live packet sniffing, feature extraction & ML threat classification' },
      { name: 'Nmap & Network Discovery', context: 'Port/service enumeration & topology verification' },
      { name: 'Burp Suite & Web App Testing', context: 'HTTP proxy inspection, auth testing & request tampering' },
      { name: 'Metasploit & Kali Linux', context: 'Controlled penetration testing, Wi-Fi deauth labs & hash cracking' },
    ],
  },
  {
    id: 'fullstack',
    name: 'Full-Stack & Databases',
    tagline: 'Type-safe frontends, REST APIs, and auditable relational databases.',
    items: [
      { name: 'React 19, Next.js & TypeScript', context: 'Production SPAs, SSR apps, TanStack Query & Zustand state' },
      { name: 'Tailwind CSS', context: 'Design tokens, responsive layouts & accessible component systems' },
      { name: 'Express, FastAPI, Django & Flask', context: 'Serverless/Node APIs and Python backend microservices' },
      { name: 'PostgreSQL, Drizzle ORM & Supabase', context: 'Auditable schemas, Auth, RLS scopes & cloud storage' },
      { name: 'MySQL, PHP & REST Architecture', context: 'RBAC schemas, input validation (Zod) & structured API contracts' },
    ],
  },
  {
    id: 'ai_data',
    name: 'AI, Data & Mobile',
    tagline: 'Agentic workflows, deep learning classifiers, BI reporting, and Android.',
    items: [
      { name: 'Google Gemini & ADK', context: 'Function calling, multi-agent delegation & external tool routing' },
      { name: 'TensorFlow, Keras & Scikit-learn', context: 'BiLSTM NLP classifiers, precision/recall/F1 evaluation & Pandas' },
      { name: 'n8n, Claude Code & Antigravity', context: 'Workflow automation & AI-assisted engineering velocity' },
      { name: 'Power BI', context: '3-month analytics training for visual KPI reporting' },
      { name: 'Flutter, Dart & Java (Android)', context: 'Cross-platform mobile apps & native Android CRUD workflows' },
    ],
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Enterprise & Full-Stack',
  'Security & Systems',
  'AI & ML',
  'Mobile & Numerical',
];

export const PROJECTS = [
  {
    slug: 'mipro-erp',
    title: 'Mipro ERP — Medical Supplier Enterprise Platform',
    shortTitle: 'Mipro ERP',
    date: '2026 (Active)',
    category: 'Enterprise & Full-Stack',
    role: 'Full-Stack Collaborator',
    visibility: 'Private Collaborator Repo',
    featured: true,
    image: '/assets/mipro_erp.jpg',
    imageFit: 'contain',
    accentTheme: 'teal',
    tags: ['TypeScript', 'React 19', 'Express', 'PostgreSQL', 'Drizzle ORM', 'Supabase'],
    summary:
      'Full-stack medical-supplier ERP handling auditable decimal-precision financial ledgers, inventory stock holds, payroll, supplier claims, and field-visit operations.',
    problem:
      'Medical supply operations require strict financial auditability, batch/stock-hold accuracy, and role-scoped approvals across accounting, warehouse, and field teams without floating-point rounding drift.',
    architecture: [
      { stage: 'Client Layer', detail: 'React 19 + TypeScript + Vite + Tailwind CSS v4 with TanStack Query, React Hook Form, Zod, Recharts & Leaflet maps' },
      { stage: 'API Layer', detail: 'Express serverless API enforcing RBAC query scopes, owner authority controls, and structured error handling' },
      { stage: 'Domain Engine', detail: 'Decimal.js string-precision accounting postings, stock-control holds, payroll, returns & supplier claim workflows' },
      { stage: 'Data & Auth', detail: 'PostgreSQL via Drizzle ORM, Supabase Auth & Storage, plus ExcelJS exports and automated hosted test suites' },
    ],
    highlights: [
      'Financial calculations use decimal-string arithmetic (`decimal.js`) with auditable source-linked ledger postings.',
      'Modular domain architecture covering Trading, Inventory/Stock Holds, Payroll, Supplier Claims, Returns, and Workforce Field Visits.',
      'Backed by unit and hosted integration test suites (`tsx --test`, PGlite, Playwright) across security, concurrency, and ledger integrity.',
    ],
    metrics: [
      { label: 'STACK', value: 'TS + React 19' },
      { label: 'PERSISTENCE', value: 'PostgreSQL + Drizzle' },
      { label: 'PRECISION', value: 'Decimal.js Ledger' },
      { label: 'ACCESS', value: 'Private Repo' },
    ],
    modules: ['src/domains/*', 'server/ledger/*', 'server/operations/*', 'server/finance/*', 'database/*', 'drizzle.config.ts'],
    repoUrl: null,
    repoNote: 'Private collaborator repository (confidential enterprise codebase)',
  },
  {
    slug: 'nids',
    title: 'NIDS — Real-Time Network Intrusion Detection System',
    shortTitle: 'NIDS',
    date: '12/2025 – 01/2026',
    category: 'Security & Systems',
    role: 'Creator & Lead Developer',
    visibility: 'Public · Award Winner',
    featured: true,
    image: '/assets/nids.jpg',
    tags: ['Python', 'Scapy', 'Machine Learning', 'DNS Protocol', 'Ubuntu'],
    summary:
      'Real-time packet sniffer and ML-powered intrusion detection system built from scratch with a live Ubuntu monitoring dashboard; awarded Best Project in Computer Security Lab.',
    problem:
      'Static firewall rules often miss volumetric anomalies and suspicious DNS/traffic bursts on local networks unless packets are captured, featurized, and scored in real time.',
    architecture: [
      { stage: 'Model Training', detail: '`01_train_model.py` trains the traffic classifier on labeled benign vs. malicious network flow features' },
      { stage: 'Packet Capture', detail: '`02_realtime_nids.py` sniffs live interfaces via Scapy, parsing IP/TCP/UDP/DNS metadata in real time' },
      { stage: 'Stress Simulation', detail: '`03_ddos_attack.py` generates controlled flood/attack traffic in isolated lab testing to validate detection' },
      { stage: 'Telemetry UI', detail: '`04_visualize_results.py` renders live Ubuntu dashboards and logs flagged events for triage' },
    ],
    highlights: [
      'Awarded Best Project in the Computer Security Lab course at IIUC (2026).',
      'End-to-end 4-script pipeline from model training and Scapy live sniffing to controlled DDoS validation and visualization.',
      'Designed specifically for real-time execution and logging on Ubuntu Linux.',
    ],
    metrics: [
      { label: 'CAPTURE', value: 'Scapy Live' },
      { label: 'PIPELINE', value: '4 Core Modules' },
      { label: 'ENVIRONMENT', value: 'Ubuntu Linux' },
      { label: 'HONOR', value: 'Best Project' },
    ],
    modules: ['01_train_model.py', '02_realtime_nids.py', '03_ddos_attack.py', '04_visualize_results.py', 'requirements.txt'],
    repoUrl: 'https://github.com/Alambinamin/Network-Intrusion-Detection-System',
  },
  {
    slug: 'service-for-humanity',
    title: 'Service for Humanity — Bilingual Aid Web Platform',
    shortTitle: 'Service for Humanity',
    date: '11/2026',
    category: 'Enterprise & Full-Stack',
    role: 'Founding Member & Web Engineer',
    visibility: 'Public Repo · Live',
    featured: true,
    image: '/assets/service_for_humanity.jpg',
    liveUrl: 'https://serviceforhumanity.vercel.app',
    accentTheme: 'teal',
    tags: ['React 18', 'Vite', 'React Router', 'Lenis', 'English & বাংলা'],
    summary:
      'Official bilingual (English & Bengali) web platform for the Service for Humanity non-profit in Bangladesh, featuring filtered case studies, gallery lightbox, and aid workflows.',
    problem:
      'Community contributors abroad and local volunteers needed a fast, bilingual platform to inspect verified aid work, view field photography, and access direct bKash/Nagad/bank support details.',
    architecture: [
      { stage: 'Bilingual Layer', detail: '`src/data/translations.js` switches all UI strings, navigation, and headings cleanly between English and বাংলা' },
      { stage: 'Content Store', detail: '`src/data/content.js` centralizes impact counters, field stories, gallery items, and payment channels' },
      { stage: 'Multi-Page UI', detail: 'React Router routes across Home, About, Our Work (category filters), Gallery Lightbox, Support Us, and Contact' },
      { stage: 'Smooth Motion', detail: 'Lenis scroll integration + Vite production bundling for static CDN/Vercel/Pages delivery' },
    ],
    highlights: [
      'Full English & Bengali (`বাংলা`) navbar toggle across all 6 pages.',
      'Interactive category filtering on Our Work case studies and lightbox modal viewing in Gallery.',
      'Clean separation between structured story data and UI components for rapid volunteer updates.',
    ],
    metrics: [
      { label: 'LANGUAGES', value: 'EN + বাংলা' },
      { label: 'PAGES', value: '6 Routes' },
      { label: 'FRAMEWORK', value: 'React + Vite' },
      { label: 'STATUS', value: 'Public Repo' },
    ],
    modules: ['src/data/content.js', 'src/data/translations.js', 'src/pages/*', 'vite.config.js', 'vercel.json'],
    repoUrl: 'https://github.com/Alambinamin/Service-for-Humanity-Website',
  },
  {
    slug: 'spam-detection',
    title: 'Spam Email Detection — Deep Learning & NLP Pipeline',
    shortTitle: 'Spam Detection BiLSTM',
    date: '10/2024 – 11/2024',
    category: 'AI & ML',
    role: 'ML & NLP Developer',
    visibility: 'Public Repo',
    featured: false,
    image: '/assets/spam_detection.jpg',
    tags: ['Python', 'TensorFlow / Keras', 'BiLSTM', 'NLTK', 'Scikit-learn'],
    summary:
      'Bidirectional LSTM NLP classifier with Porter stemming, class-weighted imbalance handling, and scikit-learn evaluation achieving 98.93% test accuracy and 0.9918 precision.',
    problem:
      'Spam datasets are heavily imbalanced (4,516 ham vs. 653 spam in the UCI SMS Spam Collection), so naive accuracy masks false positives or missed spam unless precision, recall, and class weights are balanced.',
    architecture: [
      { stage: 'Ingestion', detail: '`data_loader.py` fetches and prepares the 5,169-message UCI SMS/email dataset' },
      { stage: 'NLP Cleaning', detail: '`preprocess.py` normalizes URLs/emails/numbers into placeholder tokens, removes stopwords, and applies Porter stemming' },
      { stage: 'BiLSTM Model', detail: '`train.py`: Embedding -> SpatialDropout -> BiLSTM(64) -> BiLSTM(32) -> Dense(64) -> Dropout -> Dense(1, sigmoid)' },
      { stage: 'Inference & Eval', detail: '`predict.py` + `artifacts/` log confusion matrix, training curves, precision, recall, and F1-score' },
    ],
    highlights: [
      'Tested on 1,032 holdout messages: 98.93% Accuracy, 0.9918 Precision, 0.9237 Recall, and 0.9565 F1-score.',
      'Trained with class weights, early stopping, and learning-rate reduction to handle class imbalance.',
      'Includes standalone CLI inference (`predict.py`) for instant single-message scoring.',
    ],
    metrics: [
      { label: 'ACCURACY', value: '98.93%' },
      { label: 'PRECISION', value: '0.9918' },
      { label: 'RECALL', value: '0.9237' },
      { label: 'F1-SCORE', value: '0.9565' },
    ],
    modules: ['data_loader.py', 'preprocess.py', 'train.py', 'predict.py', 'requirements.txt'],
    repoUrl: 'https://github.com/Alambinamin/Spam-Email-Detection-with-Deep-Learning-NLP',
  },
  {
    slug: 'ai-agents',
    title: 'Tool-Driven AI Agents with Google Gemini',
    shortTitle: 'Gemini Tool Agents',
    date: '11/2025 – 12/2025',
    category: 'AI & ML',
    role: 'AI Systems Developer',
    visibility: 'Public Repo',
    featured: false,
    image: '/assets/ai_agents.jpg',
    tags: ['Python', 'Google Gemini API', 'Google ADK', 'Function Calling', 'SerpApi'],
    summary:
      'Modular tool-calling agent architecture using Gemini as planner and synthesizer, routing tasks to external weather, trading, currency conversion, and SerpApi search tools.',
    problem:
      'LLMs hallucinate real-time numbers and calculations when answering without deterministic tools; delegating math, currency lookups, and live search to typed tools keeps outputs grounded.',
    architecture: [
      { stage: 'Planner Core', detail: 'Google Gemini + ADK interprets user intent and selects registered tool schemas' },
      { stage: 'Tool Routers', detail: 'Modular tool adapters execute external API calls (Weather, Trading, SerpApi Web Search)' },
      { stage: 'Validation & Math', detail: 'Code-executed calculations and input validation prevent arithmetic drift in currency workflows' },
      { stage: 'Test Harness', detail: '`tests/` verifies tool routing contracts and structured response synthesis' },
    ],
    highlights: [
      'Clean separation between planner orchestration (`src/`) and automated verification (`tests/`).',
      'Supports dynamic multi-step function calling and agent delegation.',
      'Environment-isolated secrets configuration via `.env.example`.',
    ],
    metrics: [
      { label: 'ORCHESTRATOR', value: 'Gemini ADK' },
      { label: 'TOOLS', value: 'Search/Trade/Weather' },
      { label: 'TESTS', value: 'pytest / unit suite' },
      { label: 'RUNTIME', value: 'Python' },
    ],
    modules: ['src/*', 'tests/*', 'requirements.txt', '.env.example'],
    repoUrl: 'https://github.com/Alambinamin/Tool-Driven-AI-Agents-with-Google-Gemini',
  },
  {
    slug: 'portfolio-monitor',
    title: 'Live Portfolio & Ubuntu System Monitor',
    shortTitle: 'Live System Monitor',
    date: '01/2026',
    category: 'Security & Systems',
    role: 'Systems & Web Developer',
    visibility: 'Public Repo',
    featured: false,
    image: '/assets/portfolio_monitor.jpg',
    tags: ['Next.js', 'Supabase', 'Ubuntu', 'Bash', 'Telemetry'],
    summary:
      'Personal web engineering project streaming live hardware metrics from a local Ubuntu workstation to a responsive Next.js frontend via Supabase.',
    problem:
      'Expose real-time local Ubuntu host health (CPU, memory, uptime) safely on a public web interface without opening inbound ports on the home/lab machine.',
    architecture: [
      { stage: 'Ubuntu Collector', detail: 'Lightweight Bash telemetry script samples host CPU, RAM, and uptime metrics on schedule' },
      { stage: 'Cloud Relay', detail: 'Outbound HTTPS push stores snapshots inside Supabase without exposing local host ports' },
      { stage: 'Next.js UI', detail: 'Responsive dashboard subscribes and renders live node telemetry alongside portfolio data' },
    ],
    highlights: [
      'Zero inbound firewall exposure — local Ubuntu node pushes telemetry outbound to Supabase.',
      'Multi-viewport responsive layout pairing system monitoring with portfolio showcase.',
    ],
    metrics: [
      { label: 'AGENT', value: 'Ubuntu + Bash' },
      { label: 'BACKEND', value: 'Supabase' },
      { label: 'FRONTEND', value: 'Next.js' },
      { label: 'SECURITY', value: 'Outbound Push' },
    ],
    modules: ['src/*', 'public/*', '.github/workflows/deploy.yml'],
    repoUrl: 'https://github.com/Alambinamin/alambinamin.github.io',
  },
  {
    slug: 'ode-solver',
    title: 'ODE Solver — Numerical Methods Web Lab',
    shortTitle: 'ODE Solver',
    date: '09/2026',
    category: 'Mobile & Numerical',
    role: 'Frontend & Math Developer',
    visibility: 'Public Repo',
    featured: false,
    schematic: 'ode',
    accentTheme: 'amber',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Euler / Heun / RK4'],
    summary:
      'Interactive numerical methods application built for CSE-4746 comparing Euler, Heun (Improved Euler), and 4th-Order Runge-Kutta against exact analytical solutions.',
    problem:
      'Students analyzing ODE stability and step-size truncation error benefit from seeing step-by-step tabular errors and trajectory convergence curves side by side.',
    architecture: [
      { stage: 'Expression Input', detail: 'Client-side parser accepts ODE parameters, step size `h`, and interval bounds' },
      { stage: 'Solvers', detail: 'Pure JavaScript implementations of Euler (1st order), Heun (2nd order), and RK4 (4th order)' },
      { stage: 'Error & Plot', detail: 'Computes absolute errors against analytical solutions with tabular & graphical trajectory comparisons' },
    ],
    highlights: [
      'Implements three classic numerical integration schemes side by side in zero-dependency JavaScript.',
      'Displays absolute error comparisons and convergence plots immediately in the browser.',
    ],
    metrics: [
      { label: 'METHODS', value: 'Euler · Heun · RK4' },
      { label: 'COURSE', value: 'CSE-4746 Lab' },
      { label: 'RUNTIME', value: 'Vanilla JS' },
      { label: 'DEPS', value: 'Zero Runtime' },
    ],
    modules: ['index.html', 'css/*', 'js/*'],
    repoUrl: 'https://github.com/Alambinamin/ODE-Solver',
  },
  {
    slug: 'notemania',
    title: 'NoteMania — Native Android Notes Application',
    shortTitle: 'NoteMania Android',
    date: '01/2025',
    category: 'Mobile & Numerical',
    role: 'Android Developer',
    visibility: 'Public Repo',
    featured: false,
    schematic: 'notes',
    accentTheme: 'indigo',
    tags: ['Java', 'Android Studio', 'Email Verification', 'CRUD'],
    summary:
      'Native Java Android application for structured personal note management with sign-up, email-verified authentication, password recovery, and full CRUD workflows.',
    problem:
      'Provide mobile users a lightweight, account-authenticated notes experience with reliable verification and recovery flows.',
    architecture: [
      { stage: 'Auth Flow', detail: 'Sign-up, email-verified login, forgot-password recovery, and session logout screens' },
      { stage: 'Note Lifecycle', detail: 'Create, edit, view, and delete note activities structured in native Android Java' },
    ],
    highlights: [
      'Complete authentication lifecycle including email verification and password reset.',
      'Clean Android activity navigation for fast note capture and editing.',
    ],
    metrics: [
      { label: 'PLATFORM', value: 'Android (Java)' },
      { label: 'AUTH', value: 'Email Verified' },
      { label: 'CORE', value: 'Full CRUD' },
      { label: 'IDE', value: 'Android Studio' },
    ],
    modules: ['NoteTakingApp/*', 'README.md'],
    repoUrl: 'https://github.com/Alambinamin/NoteApp',
  },
  {
    slug: 'library-system',
    title: 'Library Management System — Full-Stack RBAC App',
    shortTitle: 'Library System',
    date: '11/2024 – 12/2024',
    category: 'Enterprise & Full-Stack',
    role: 'Full-Stack Developer',
    visibility: 'Portfolio Archive',
    featured: false,
    image: '/assets/library_system.jpg',
    tags: ['PHP', 'MySQL', 'JavaScript', 'RBAC', 'SQL'],
    summary:
      'Role-based library administration and catalog portal with normalized MySQL schemas for books, members, borrowing records, returns, and multi-filter catalog search.',
    problem:
      'Manual book lending ledgers break down on availability tracking and overdue returns when catalogs and student memberships scale.',
    architecture: [
      { stage: 'Access Layer', detail: 'Role-based views separating Librarian/Admin controls from Member catalog browsing' },
      { stage: 'MySQL Schema', detail: 'Normalized relational tables linking books, members, active loans, and return history' },
      { stage: 'Search UI', detail: 'Filtered search and sorting by category, author, and real-time copy availability' },
    ],
    highlights: [
      'Designed normalized relational schemas for inventory, borrowing, and return auditing.',
      'Implemented multi-parameter catalog filtering and role-guarded administrative endpoints.',
    ],
    metrics: [
      { label: 'BACKEND', value: 'PHP + MySQL' },
      { label: 'AUTH', value: 'RBAC Roles' },
      { label: 'SEARCH', value: 'Multi-Filter' },
      { label: 'YEAR', value: '2024' },
    ],
    modules: ['auth/*', 'schema.sql', 'catalog/*', 'admin/*'],
    repoUrl: 'https://github.com/Alambinamin',
  },
];

export const ACHIEVEMENTS = {
  stats: [
    { value: '797', label: 'CODEFORCES MAX RATING' },
    { value: '1,000+', label: 'PROBLEMS SOLVED' },
    { value: '2×', label: '3RD PRIZE, INTRA-UNIV CONTESTS' },
    { value: 'Newbie', label: 'CODEFORCES RANK' },
  ],
  bullets: [
    'Solved 1,000+ algorithmic problems across Codeforces, LeetCode, and AtCoder.',
    '3rd Prize — Intra University Junior Programming Contest (June 2022).',
    '3rd Prize — Intra University Rating-Based Programming Contest (December 2024).',
  ],
  award: {
    badge: 'Best Project Award',
    course: 'Computer Security Lab — IIUC, 2026',
    quote:
      'Awarded Best Project in the Computer Security Lab course for NIDS — Network Intrusion Detection System, recognizing real-time packet analysis and ML-based threat detection.',
  },
};

export const LANGUAGES = [
  { name: 'Bangla', level: 'Native', pct: 100 },
  { name: 'English', level: 'Fluent', pct: 90 },
  { name: 'Urdu / Hindi', level: 'Conversational', pct: 55 },
];
