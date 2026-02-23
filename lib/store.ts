// lib/store.ts - Central data store with localStorage persistence

export interface Skill {
  id: string;
  name: string;
  level: number; // 0-100
  category: 'Frontend' | 'Backend' | 'ML/AI' | 'Tools' | 'Cloud';
  icon?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  image?: string;
}

export interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
  skills: string[];
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  tags: string[];
  type: 'personal' | 'team';
  featured?: boolean;
}

export interface PortfolioData {
  profile: {
    name: string;
    title: string;
    bio: string;
    email: string;
    github: string;
    linkedin: string;
    resumeUrl: string;
    profileImage: string;
    location: string;
    available: boolean;
  };
  about: {
    headline: string;
    description: string;
    stats: { label: string; value: string }[];
  };
  skills: Skill[];
  certifications: Certification[];
  workflow: WorkflowStep[];
  projects: Project[];
  experience: Experience[];
  messages: Message[];
}

const DEFAULT_DATA: PortfolioData = {
  profile: {
    name: 'Sai Madhu',
    title: 'Web + Machine Learning Engineer',
    bio: "I build scalable web systems and intelligent ML solutions that make a real-world impact. Passionate about pushing the boundaries of what's possible at the intersection of modern web engineering and artificial intelligence.",
    email: 'jlakshmisaimadhu@gmail.com',
    github: 'https://github.com/jonnalagaddalakshmisaimadhu',
    linkedin: 'https://www.linkedin.com/in/sai-madhu-jonnalagadda-6ab53a340/',
    resumeUrl: '/resume.pdf',
    profileImage: '/profile.png',
    location: 'India',
    available: true,
  },
  about: {
    headline: 'Building the future, one model at a time.',
    description: 'I am a passionate Full-Stack and Machine Learning Engineer with expertise in building production-grade web applications and deploying intelligent AI/ML systems. I thrive at the intersection of software engineering and data science—designing scalable architectures, training deep learning models, and delivering end-to-end solutions that solve real problems.',
    stats: [
      { label: 'Projects Built', value: '11' },
      { label: 'ML Models Deployed', value: '2' },
      { label: 'LeetCode Solved', value: '179' },
      { label: 'Years Experience', value: '1.5+' },
    ],
  },
  skills: [
    // Frontend
    { id: 's1', name: 'React / Next.js', level: 90, category: 'Frontend' },
    { id: 's2', name: 'TypeScript', level: 85, category: 'Frontend' },
    { id: 's3', name: 'Tailwind CSS', level: 92, category: 'Frontend' },
    { id: 's4', name: 'Vue.js', level: 75, category: 'Frontend' },
    // Backend
    { id: 's5', name: 'Node.js / Express', level: 88, category: 'Backend' },
    { id: 's6', name: 'Python / FastAPI', level: 92, category: 'Backend' },
    { id: 's7', name: 'PostgreSQL', level: 82, category: 'Backend' },
    { id: 's8', name: 'MongoDB', level: 80, category: 'Backend' },
    // ML/AI
    { id: 's9', name: 'PyTorch / TensorFlow', level: 88, category: 'ML/AI' },
    { id: 's10', name: 'Scikit-learn', level: 90, category: 'ML/AI' },
    { id: 's11', name: 'NLP / LLMs', level: 85, category: 'ML/AI' },
    { id: 's12', name: 'Computer Vision', level: 80, category: 'ML/AI' },
    { id: 's13', name: 'RAG / Vector DBs', level: 78, category: 'ML/AI' },
    // Tools
    { id: 's14', name: 'Git / GitHub', level: 95, category: 'Tools' },
    { id: 's15', name: 'Docker', level: 82, category: 'Tools' },
    { id: 's16', name: 'Linux / Bash', level: 85, category: 'Tools' },
    // Cloud
    { id: 's17', name: 'AWS', level: 75, category: 'Cloud' },
    { id: 's18', name: 'Vercel / Netlify', level: 90, category: 'Cloud' },
    { id: 's19', name: 'Firebase / Supabase', level: 82, category: 'Cloud' },
  ],
  certifications: [
    {
      id: 'c1',
      title: 'Machine Learning Internship',
      issuer: 'Cognifyz Technologies',
      date: '2025',
      credentialUrl: 'https://www.linkedin.com/posts/sai-madhu-jonnalagadda-6ab53a340_machinelearning-ai-webdevelopment-activity-7428712064837263360-lUnG',
    },
    {
      id: 'c2',
      title: 'Web Development Internship',
      issuer: 'Cognifyz Technologies',
      date: '2024',
      credentialUrl: 'https://www.linkedin.com/posts/sai-madhu-jonnalagadda-6ab53a340_internshipcompleted-webdevelopment-cognifyztechnologies-activity-7414196557211799553-5eD0',
    },
    {
      id: 'c3',
      title: 'PU Code Hackathon - AgroTech',
      issuer: 'Parul University',
      date: '2025',
      credentialUrl: 'https://www.linkedin.com/posts/sai-madhu-jonnalagadda-6ab53a340_hackathonexperience-pucodehackathon-agrotech-activity-7422128946705739777-lZft',
    },
    {
      id: 'c4',
      title: 'Artificial Intelligence Certification',
      issuer: 'IBM',
      date: '2024',
      credentialUrl: 'https://www.linkedin.com/posts/sai-madhu-jonnalagadda-6ab53a340_ai-artificialintelligence-ibm-activity-7381565634654019584-LgB0',
    },
    {
      id: 'c5',
      title: 'Bharatiya Antariksh Hackathon',
      issuer: 'ISRO',
      date: '2024',
      credentialUrl: 'https://www.linkedin.com/posts/sai-madhu-jonnalagadda-6ab53a340_isro-bharatiyaantarikshhackathon-missiondhruva-activity-7374352472343199745-UWP1',
    },
    {
      id: 'c6',
      title: 'AWS Cloud Practitioner',
      issuer: 'AWS / Parul University',
      date: '2024',
      credentialUrl: 'https://www.linkedin.com/posts/sai-madhu-jonnalagadda-6ab53a340_aws-cloudcomputing-awscloudpractitioner-activity-7351168203571486720-8eVn',
    },
    {
      id: 'c7',
      title: 'HTML Front End Development',
      issuer: 'Great Learning',
      date: '2023',
      credentialUrl: 'https://www.linkedin.com/posts/sai-madhu-jonnalagadda-6ab53a340_frontenddevelopment-html-greatlearning-activity-7278033364572336128-PfKY',
    },
  ],
  workflow: [
    { id: 'w1', title: 'W5 Methodology', description: 'Applying Who, What, Where, When, and Why to deeply understand requirements and user needs before writing a single line of code.' },
    { id: 'w2', title: 'SDLC Logic', description: 'Following Agile and structured Development Life Cycle to ensure scalable, maintainable, and robust software architecture.' },
    { id: 'w3', title: 'AI-First Development', description: 'Effectively leveraging ChatGPT and Antigravity to accelerate coding, debugging, and logic optimization while maintaining code quality.' },
    { id: 'w4', title: 'ML & Data Research', description: 'Utilizing Google Colab for training and fine-tuning high-performance Machine Learning models with rapid experimentation.' },
    { id: 'w5', title: 'Integration & Testing', description: 'Seamlessly integrating AI models into web systems and performing rigorous final testing for cross-platform compatibility.' },
    { id: 'w6', title: 'Deployment', description: 'Automating deployment pipelines through CI/CD to production environments for high availability and performance.' },
  ],
  projects: [
    {
      id: 'p1',
      title: 'FarmIQ — AI Agro Intelligence',
      description: 'A full-stack AI-powered agricultural platform with crop disease detection, market analytics, and farmer advisory via LLMs. Integrated Gemini multimodal API for crop analysis.',
      techStack: ['Next.js', 'FastAPI', 'PyTorch', 'Gemini', 'PostgreSQL'],
      githubUrl: 'https://github.com/jonnalagaddalakshmisaimadhu',
      liveUrl: 'https://farmiq-agrovisionai.firebaseapp.com/',
      tags: ['ML', 'Web', 'AI', 'Full Stack'],
      type: 'team',
      featured: true,
    },
    {
      id: 'p2',
      title: 'Games.io — Classic Reimagined',
      description: 'A gaming platform featuring classic games rebuilt with modern tech, focusing on smooth performance and engaging UI/UX.',
      techStack: ['React', 'Firebase', 'Web Graphics'],
      githubUrl: 'https://github.com/jonnalagaddalakshmisaimadhu',
      liveUrl: 'https://classicplay-games.web.app/',
      tags: ['Web', 'Gaming', 'Firebase'],
      type: 'personal',
      featured: true,
    },
    {
      id: 'p3',
      title: 'Recipe AI — Intelligent Cooking',
      description: 'An AI-driven recipe generator that suggests meals based on available ingredients and dietary preferences using advanced LLM prompts.',
      techStack: ['React', 'Tailwind', 'AI API', 'Netlify'],
      githubUrl: 'https://github.com/jonnalagaddalakshmisaimadhu',
      liveUrl: 'https://gregarious-sawine-203c5a.netlify.app/',
      tags: ['AI', 'Web', 'Full Stack'],
      type: 'personal',
    },
    {
      id: 'p4',
      title: 'LeetCode Profile',
      description: 'Active learner and problem solver on LeetCode, focusing on Data Structures and Algorithms. Successfully solved over 179 problems.',
      techStack: ['Java', 'C++', 'Python', 'DS & Algo'],
      liveUrl: 'https://leetcode.com/u/Jonnalagaddalakshmisaimadhu/',
      tags: ['Coding', 'Algorithms'],
      type: 'personal',
    },
    {
      id: 'p5',
      title: 'Real-Time Collaborative Platform',
      description: 'Team-built collaborative platform with WebSockets, real-time presence, document collaboration, and role-based access control.',
      techStack: ['Next.js', 'Socket.io', 'Redis', 'PostgreSQL', 'Docker'],
      githubUrl: 'https://github.com/jonnalagaddalakshmisaimadhu',
      liveUrl: '#',
      tags: ['Web', 'Full Stack', 'Team'],
      type: 'team',
      featured: true,
    },
  ],
  experience: [
    {
      id: 'exp1',
      company: 'Cognifyz Technologies',
      role: 'Machine Learning Intern',
      duration: 'Jan 2026 - Feb 2026',
      description: 'During my internship at Cognifyz Technologies, I focused on developing intelligent solutions and tackled various technical challenges in the ML domain.',
      skills: ['Python', 'Machine Learning', 'Data Analysis'],
    },
    {
      id: 'exp2',
      company: 'Cognifyz Technologies',
      role: 'Web Development Intern',
      duration: 'Dec 2025 - Jan 2026',
      description: 'Completed a Web Development internship focused on building modern web infrastructures and gaining hands-on experience in frontend technologies.',
      skills: ['Web Infrastructure', 'Frontend Development', 'JavaScript'],
    },
  ],
  messages: [],
};

const STORAGE_KEY = 'portfolio_data_v2';

export function getPortfolioData(): PortfolioData {
  if (typeof window === 'undefined') return DEFAULT_DATA;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return { ...DEFAULT_DATA, ...JSON.parse(stored) };
  } catch { }
  return DEFAULT_DATA;
}

export function savePortfolioData(data: PortfolioData): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch { }
}

export function resetPortfolioData(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}
