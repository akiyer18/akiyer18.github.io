/**
 * Personal / featured projects (non-university coursework).
 * Same card format: title, positioning, bullets, GitHub, optional tags/featured.
 */
export const personalProjects = [
  {
    id: 'arohaflow',
    title: 'ArohaFlow: A Planner That Survives Bad Days',
    positioning:
      'A personal planning app with its own agent service, built with Cursor and Claude Code from idea to demo.',
    bullets: [
      'One agent service shared by the web app, a scheduler and AI assistants through MCP.',
      'Gmail is read only, and the AI proposes while the user decides.',
      '164 automated tests and 14 written design decisions.',
    ],
    github: 'https://github.com/akiyer18/ArohaFlow-TheGrowthPlatform',
    page: '/arohaflow/',
    tags: ['agentic'],
    featured: true,
  },
  {
    id: 'vision-studio',
    title: 'Vision Studio: AI Music Coach',
    positioning:
      'Built with a four person team at the ADE Lab Hackathon in Amsterdam, going from concept to working demo in two days.',
    bullets: [
      "Developed an AI agent that turns a music producer's creative goals into clear instructions, plus a simple dashboard to show its feedback.",
      'Tools: Amazon Bedrock, AgentCore, Claude, Python',
    ],
    github: null,
    tags: ['agentic', 'hackathon'],
    featured: true,
  },
  {
    id: 'internal-rag-agent',
    title: 'Internal RAG Agent (Amazon Bedrock AgentCore)',
    positioning:
      'Documentation assistant built as an assignment on Amazon Bedrock AgentCore Runtime using the Strands SDK and Claude Sonnet, with a two-pass lexical retrieval pipeline and programmatic source citation.',
    bullets: [
      '75% exact accuracy and 95% recall on a 20-question golden evaluation set.',
      'Jinja2 prompt architecture with source citation; documented tradeoffs between lexical retrieval and MCP Gateway tool routing.',
      'Deployed end to end via AgentCore CLI and AWS CDK.',
    ],
    github: 'https://github.com/akiyer18/InternalRAGAgent',
    tags: ['agentic'],
    featured: true,
  },
  {
    id: 'hapsah-thesis-kg',
    title: 'Knowledge Graph Construction at Hapsah (Thesis)',
    positioning:
      'Built a Python information extraction pipeline that uses LLMs to turn unstructured text into structured facts and links them to verified Wikidata identifiers.',
    bullets: [
      'Designed an evaluation approach that showed where the pipeline made errors, to make targeted improvements instead of relying on a single overall score.',
    ],
    github: null,
    tags: ['knowledge-graph', 'agentic'],
    featured: true,
  },
]

export const featuredProjects = personalProjects.filter((p) => p.featured)

// For compatibility if needed elsewhere
export const portfolioProjects = personalProjects
