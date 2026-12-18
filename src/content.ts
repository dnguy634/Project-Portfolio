// All site copy lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Daniel Nguyen',
  role: 'Product · Program Management',
  location: 'Anaheim, CA',
  summary:
    'CS + Business grad who builds and ships products end to end. Shipped a full-stack AI app on AWS and drove product work at BeReal, News Corp, and NASA L’Space.',
  email: 'nguyendkdaniel@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/daniel-nguyen-a495b720b/' }, 
    { label: 'GitHub', href: 'https://github.com/dnguy634' },
    { label: 'Resume', href: '/resume.pdf' }, 
  ],
}

export type Project = {
  name: string
  tagline: string
  description: string[]
  stack?: string[]
  links?: { label: string; href: string }[]
  featured?: boolean
}

export const projects: Project[] = [
  {
    name: 'CourtVision',
    tagline: 'Full-stack AI app for NBA player predictions',
    featured: true,
    description: [
      'Checking player prop lines against stats by hand was slow, so I scoped and shipped a full-stack app that predicts a player’s next-game points with a confidence range.',
      'Set success metrics before building: beat a season-average baseline and produce calibrated ranges. A LightGBM model trained on 78K games hits both — 5.05 vs. 5.19 average points error, and an 80% range that captures 78% of outcomes.',
      'A Claude-powered agent answers questions like “Will Player X go over 22.5?” by calling the app’s own APIs, so every answer is backed by real data. Data refreshes nightly on AWS.',
    ],
    stack: ['Next.js', 'TypeScript', 'Python', 'LightGBM', 'AWS CDK', 'Lambda', 'API Gateway', 'S3', 'Claude API'],
    links: [
      { label: 'Live demo', href: 'https://court-vision-app.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/dnguy634/CourtVision' },
    ],
  },
  {
    name: 'RobbinBooks',
    tagline: 'Co-founder · Sports analytics subscription',
    description: [
      'Co-founded and grew a paid sports analytics community to 100+ members, delivering daily positive expected value (+EV) opportunities.',
      'Compared implied odds across sportsbooks and DFS platforms to find picks with a measurable edge, with every result tracked publicly in Pikkit. Built CourtVision in-house to speed up research for members.',
    ],
  },
  {
    name: 'Todo List',
    tagline: 'React app for tracking school labs and projects',
    description: [
      'Built an interactive to-do app to keep track of my own school labs and projects.',
      'Organized it into reusable React components with state management that updates the list instantly as tasks change. Built with Vite for fast local development and an optimized production build.',
    ],
    stack: ['React', 'JavaScript', 'Vite'],
    links: [
      { label: 'Live demo', href: 'https://todo-list-dnguy634.netlify.app/' },
    ],
  },
]

export type Role = {
  company: string
  title: string
  dates: string
  bullets: string[]
}

export const experience: Role[] = [
  {
    company: 'NASA L’Space Program',
    title: 'Project Coordinator / Systems Engineer',
    dates: 'Jan 2026 – Apr 2026',
    bullets: [
      'Led sprint planning and milestone tracking for a 9-person cross-functional team, working around conflicting schedules to deliver multiple proposals on two-week deadlines.',
      'Defined requirements and success metrics for mission concepts, including a biochip and a solar panel solution, translating mission needs into measurable criteria.',
      'Owned the proposal lifecycle from requirements through technical analysis, quad charts, and documentation aligned with NASA engineering standards.',
    ],
  },
  {
    company: 'BeReal',
    title: 'Product Management Externship',
    dates: 'Oct 2025 – Dec 2025',
    bullets: [
      'Identified onboarding friction and designed “Squad Start,” a group-invite flow that fills new users’ feeds with friends from day one to lift activity and retention.',
      'Benchmarked 3 leading social platforms to find engagement features BeReal could adopt, such as streak freezes and weekly recaps.',
      'Presented prioritized recommendations to BeReal’s product team with requirements, user flows, and success metrics for each concept.',
    ],
  },
  {
    company: 'News Corp',
    title: 'AI Product Strategy Externship',
    dates: 'May 2025 – Jul 2025',
    bullets: [
      'Ran user research (20+ surveys and interviews) on Gen Z news habits, trust, and attitudes toward AI-curated content, and synthesized findings into key engagement trends.',
      'Scored AI use cases across News Corp’s digital publications on customer value, business impact, and feasibility; recommended an AI-personalized news experience for Gen Z.',
      'Delivered a product strategy proposal covering target users, value propositions, risks, and success metrics.',
    ],
  },
]

export const education = {
  school: 'University of California, Riverside',
  degree: 'B.S. Computer Science with Business Applications',
  detail: 'GPA 3.5',
}

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'Product',
    items: ['Product requirements', 'Roadmapping', 'User research', 'Competitive analysis', 'User flows', 'Agile'],
  },
  {
    group: 'Technical',
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'React', 'Next.js', 'PostgreSQL', 'AWS', 'Docker'],
  },
  { group: 'Tools', items: ['Jira', 'Linear', 'Excel', 'Git / GitHub', 'Vercel'] },
]
