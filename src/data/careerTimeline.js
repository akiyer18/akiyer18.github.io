/**
 * Career progression for homepage timeline.
 * Reverse chronological order (most recent first). Concise, impact-focused.
 */
export const careerTimeline = [
  {
    id: 'hapsah',
    period: 'February 2026 to August 2026',
    role: 'Artificial Intelligence Intern (MSc Thesis)',
    company: 'Hapsah.org',
    bullets: [
      'Built a Python information extraction pipeline that uses LLMs to turn unstructured text into structured facts and links them to verified Wikidata identifiers.',
      'Designed an evaluation approach that showed where the pipeline made errors, to make targeted improvements instead of relying on a single overall score.',
    ],
  },
  {
    id: 'ta',
    period: 'April 2026 to June 2026',
    role: 'Teaching Assistant, MSc Artificial Intelligence',
    company: 'Vrije Universiteit Amsterdam',
    bullets: [
      'Delivered tutorials on transformer architectures and NLP pipelines to 40+ MSc AI students.',
      'Designed and graded coding assignments on sequence modelling and language model evaluation.',
    ],
  },
  {
    id: 'cyncly',
    period: 'August 2025 to February 2026',
    role: 'Agentic AI Intern',
    company: 'Cyncly',
    bullets: [
      'Built an AI agent that reviews code changes, using a searchable map of the company\'s code to give relevant feedback.',
      'Integrated the agent into GitHub Actions so reviews ran automatically on pull requests, and evaluated it against commercial code review tools on token cost and time saved.',
    ],
  },
  {
    id: 'deloitte',
    period: 'August 2022 to June 2024',
    role: 'Analyst, Software Engineering',
    company: 'Deloitte',
    bullets: [
      'Built gRPC based backend microservices in NestJS and Node.js on a product engineering team for a corporate banking platform.',
      'Optimised SQL schemas and query execution plans, reducing latency by about 20% on critical transactional APIs.',
      'Deployed the microservices to Kubernetes and used deployment logs to find and resolve production faults.',
    ],
  },
  {
    id: 'saama',
    period: 'January 2022 to July 2022',
    role: 'AI Intern',
    company: 'Saama Technologies',
    bullets: [
      'Built machine learning suggestions for DaLia, a clinical trial insights assistant, using K-means clustering to surface the age groups most exposed to serious adverse events.',
    ],
  },
]
