import {
  SiCloudflare,
  SiDjango,
  SiGithub,
  SiJavascript,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from 'react-icons/si'
import { Network, Webhook } from 'lucide-react'

export const training = [
  'Multi-Agent Systems',
  'Model Context Protocol',
  'Pydantic AI',
  'Tool Calling',
  'Structured Outputs',
  'API Integration',
]

export const skills = [
  { id: 'ai', name: 'Artificial Intelligence', skills: ['Agentic AI', ...training.slice(0, 5)] },
  {
    id: 'backend',
    name: 'Backend Engineering',
    skills: ['Python', 'Django', 'Node.js', 'Express.js', 'RESTful APIs', 'API Integration'],
  },
  { id: 'data', name: 'Database Systems', skills: ['PostgreSQL', 'Supabase', 'SQL'] },
  {
    id: 'frontend',
    name: 'Frontend Development',
    skills: [
      'React.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'Vite',
      'TanStack React Query',
    ],
  },
  {
    id: 'security',
    name: 'Authentication & Security',
    skills: ['JWT', 'Google OAuth 2.0', 'Secure Cookies'],
  },
  {
    id: 'tools',
    name: 'Developer Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'npm', 'Cloudflare Pages'],
  },
] as const

export const technologies = [
  ['Python', SiPython],
  ['React', SiReact],
  ['Django', SiDjango],
  ['TypeScript', SiTypescript],
  ['JavaScript', SiJavascript],
  ['Node.js', SiNodedotjs],
  ['PostgreSQL', SiPostgresql],
  ['Supabase', SiSupabase],
  ['GitHub', SiGithub],
  ['Tailwind CSS', SiTailwindcss],
  ['Vite', SiVite],
  ['Cloudflare', SiCloudflare],
] as const

export const orbit = [
  technologies[0],
  technologies[1],
  technologies[2],
  technologies[3],
  technologies[6],
  technologies[5],
  ['Agentic AI', Network],
  ['REST APIs', Webhook],
] as const

export const keywords = [
  'Artificial Intelligence',
  'Full-Stack Development',
  'Agentic Systems',
  'Intelligent Automation',
  'Digital Experiences',
]

export const principles = [
  'Understand the problem',
  'Design the solution',
  'Engineer the system',
  'Refine the experience',
]
