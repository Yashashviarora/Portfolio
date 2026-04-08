import type { SkillItem, ProjectItem, ExperienceItem, ContactItem, NavItem } from '@/types'

export const NAV_ITEMS: NavItem[] = [
  { id: 'home',       label: 'Home',       icon: '⌂' },
  { id: 'about',      label: 'About',      icon: '◉' },
  { id: 'skills',     label: 'Skills',     icon: '◈' },
  { id: 'experience', label: 'Experience', icon: '◆' },
  { id: 'projects',   label: 'Projects',   icon: '◇' },
  { id: 'contact',    label: 'Contact',    icon: '◎' },
]

export const SKILLS: SkillItem[] = [
  { name: 'React.js',     level: 88, color: '#61dafb', category: 'Frontend',  icon: '⚛' },
  { name: 'Next.js',      level: 85, color: '#ffffff', category: 'Frontend',  icon: '▲' },
  { name: 'TypeScript',   level: 82, color: '#3178c6', category: 'Language',  icon: 'TS' },
  { name: 'Python',       level: 90, color: '#3776ab', category: 'Language',  icon: '🐍' },
  { name: 'FastAPI',      level: 85, color: '#009688', category: 'Backend',   icon: '⚡' },
  { name: 'Tailwind CSS', level: 90, color: '#06b6d4', category: 'Frontend',  icon: '🎨' },
  { name: 'Node.js',      level: 75, color: '#68a063', category: 'Backend',   icon: '🟢' },
  { name: 'MongoDB',      level: 78, color: '#47a248', category: 'Database',  icon: '🍃' },
  { name: 'MySQL',        level: 80, color: '#4479a1', category: 'Database',  icon: '🗄' },
  { name: 'OpenCV',       level: 78, color: '#5c3317', category: 'AI/Vision', icon: '👁' },
  { name: 'Git',          level: 88, color: '#f05032', category: 'DevOps',    icon: '🔀' },
  { name: 'Linux/RHCSA',  level: 80, color: '#fcc624', category: 'DevOps',    icon: '🐧' },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'parking',
    title: 'Smart Parking System',
    subtitle: 'Kansoftware Solution Pvt Ltd',
    period: 'Oct 2024 – Present',
    tech: ['Next.js', 'FastAPI', 'Stripe', 'Tailwind', 'REST APIs'],
    description: 'Full-stack parking management platform with real-time booking, Stripe payments, and multi-tenant architecture.',
    achievements: [
      'Built Next.js dashboard for Stripe onboarding & revenue sharing',
      'Designed async FastAPI services — reduced API response time ~40%',
      'Integrated Stripe Connect for automated account onboarding',
      'Built integrations with Zebra printers, T2, PAVE & Passport',
    ],
    color: '#6c8eff',
    gradient: 'from-blue-600/20 to-violet-600/20',
    link: '#',
  },
  {
    id: 'wealth',
    title: 'Wealth Management Platform',
    subtitle: 'Kansoftware Solution Pvt Ltd',
    period: 'Oct 2024 – Present',
    tech: ['React.js', 'FastAPI', 'Multi-tenant', 'REST APIs'],
    description: 'Advisor and tenant lifecycle management platform with portfolio tracking and client dashboards.',
    achievements: [
      'Implemented advisor & tenant lifecycle modules',
      'Developed reusable React component library',
      'Contributed to secure multi-tenant architecture',
    ],
    color: '#a78bfa',
    gradient: 'from-violet-600/20 to-pink-600/20',
  },
  {
    id: 'eyantra',
    title: 'E-Yantra Robotics',
    subtitle: 'IIT Bombay · Rank 6 / 375 Teams',
    period: 'Sep 2022 – Apr 2023',
    tech: ['Python', 'OpenCV', 'A* Algorithm', 'PID Control', 'WebSocket'],
    description: 'Autonomous robot with A* pathfinding, PID control, and real-time computer vision — ranked 6th nationally.',
    achievements: [
      'Ranked 6th nationally among 375 teams',
      'Implemented A* pathfinding for dynamic environments',
      'PID control for precise autonomous navigation',
      'WebSocket real-time sensor data exchange',
    ],
    color: '#34d399',
    gradient: 'from-emerald-600/20 to-cyan-600/20',
    link: 'https://www.youtube.com/watch?v=wXoWaKRCRAQ',
  },
]

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Kansoftware Solution Pvt Ltd',
    role: 'Full Stack Developer',
    period: 'Oct 2024 – Present',
    description: 'Building production-grade web applications with Next.js, React.js & Python FastAPI. Working on Smart Parking and Wealth Management platforms.',
    tech: ['Next.js', 'React.js', 'FastAPI', 'Stripe', 'Tailwind CSS'],
    color: '#6c8eff',
  },
  {
    company: 'MBM University',
    role: 'B.E. Information Technology',
    period: '2020 – 2024',
    description: 'Bachelor of Engineering in Information Technology. Strong foundation in algorithms, data structures, and software engineering.',
    tech: ['C++', 'Python', 'Java', 'DBMS', 'OS'],
    color: '#a78bfa',
  },
  {
    company: 'E-Yantra · IIT Bombay',
    role: 'Robotics Engineer (Competition)',
    period: 'Sep 2022 – Apr 2023',
    description: 'National robotics competition. Built fully autonomous robot with computer vision and pathfinding algorithms.',
    tech: ['Python', 'OpenCV', 'A*', 'PID', 'CoppeliaSim'],
    color: '#34d399',
  },
]

export const CONTACTS: ContactItem[] = [
  { label: 'Email',    value: 'yashashviarora11@gmail.com',       link: 'mailto:yashashviarora11@gmail.com',        icon: '✉',  color: '#6c8eff' },
  { label: 'LinkedIn', value: 'linkedin.com/in/yashashvi-arora',  link: 'https://www.linkedin.com/in/yashashvi-arora', icon: '💼', color: '#a78bfa' },
  { label: 'Phone',    value: '+91 82908 95691',                   link: 'tel:+918290895691',                        icon: '📞', color: '#34d399' },
  { label: 'Location', value: 'Udaipur, Rajasthan, India',                                                           icon: '📍', color: '#f59e0b' },
]

export const PROFILE = {
  name: 'Yashashvi Arora',
  role: 'Full Stack Developer',
  tagline: 'Building production-grade web apps with Next.js, React & FastAPI',
  experience: '1+ Year Professional Experience',
  certification: 'RHCSA Certified',
  education: 'B.E. IT — MBM University (2020–2024)',
}
