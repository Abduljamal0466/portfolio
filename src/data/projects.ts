export type Project = {
  slug: string
  name: string
  category: string
  description: string
  role: string
  problem: string
  implementation: string
  focus: { title: string; copy: string }[]
  layers: string[]
  visual: 'resume' | 'publishing'
  imageAlt: string
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    slug: 'ai-resume-builder',
    name: 'AI-Powered Resume Builder',
    category: 'Full-Stack Development / AI Integration',
    description:
      'A full-stack resume-building application featuring secure authentication, database-driven functionality, and AI-assisted features.',
    role: 'Full-stack developer',
    problem:
      'A resume changes with each application. People need a way to revise their experience, keep their information private and get help with wording without losing control of the final draft.',
    implementation:
      'The application brings the resume editor, user authentication and stored resume data into one workflow. The interface handles editing, while the backend connects user accounts to saved content and AI assistance.',
    focus: [
      {
        title: 'Authentication',
        copy: 'Resume data is personal. Signing in establishes whose information the application should load and which records that person can update.',
      },
      {
        title: 'AI assistance',
        copy: 'AI supports the writing process. The editor concept below shows how a suggested revision could sit alongside the original, leaving the decision to the writer.',
      },
    ],
    layers: [
      'Web interface',
      'Backend API',
      'Authentication',
      'Database storage',
      'AI integration',
    ],
    visual: 'resume',
    imageAlt:
      'Illustrative resume editor with a writing panel alongside a formatted document preview',
  },
  {
    slug: 'live-publishing-platform',
    name: 'Live Publishing Platform',
    category: 'Web Development / Platform Engineering',
    description:
      'Contributed to the development of a live publishing platform, gaining practical experience in application development, debugging, and API integration.',
    role: 'Contributing developer',
    problem:
      'On a live publishing platform, a small discrepancy between the content returned by an API and what readers see can interrupt the reading experience. Changes need to fit the existing application.',
    implementation:
      'I worked within the existing codebase on application development, debugging and API integration. The work involved following content from an API response through to the interface and understanding how a change interacted with the rest of the platform.',
    focus: [
      {
        title: 'API integration',
        copy: 'Working with content from an API means accounting for the shape of each response. An article title, cover image and body all have different roles in the reading experience.',
      },
      {
        title: 'Debugging',
        copy: 'I gained practice isolating issues in a live application, checking where behavior diverged from expectations and considering how a fix might affect other parts of the interface.',
      },
    ],
    layers: ['Web interface', 'API integration', 'Content rendering', 'Debugging'],
    visual: 'publishing',
    imageAlt: 'Illustrative publishing interface with an architecture feature and a story index',
  },
]
