export const portfolio = {
  name: 'Ramesh R',
  email: 'rameshramar2006@gmail.com',
  github: 'https://github.com/Rameshrri',
  introduction:
    'I build intelligent applications, reliable backend systems and practical automation tools using Python and modern web technologies.',
  resume:
    import.meta.env.VITE_REVIEWED_RESUME === 'true'
      ? import.meta.env.BASE_URL + 'ramesh-r-resume.pdf'
      : undefined,
}

export const sections = [
  { id: 'home', title: 'Home' },
  { id: 'about', title: 'About' },
  { id: 'projects', title: 'Projects' },
  { id: 'experience', title: 'Experience' },
  { id: 'skills', title: 'Skills' },
  { id: 'contact', title: 'Contact' },
] as const

export const technologies = [
  'Python',
  'React',
  'FastAPI',
  'JavaScript',
  'Node.js',
  'MySQL',
  'REST APIs',
  'Git',
  'Power Automate',
  'RAG',
  'Gemini API',
]

export const internships = [
  {
    employer: 'Redback IT Solutions',
    role: 'Full Stack Development Intern',
    dates: 'June 2026 – July 2026',
    description:
      'I built backend web services and database workflows and worked on API performance and integration.',
    details:
      'I developed data pipelines and designed and managed database schemas for transaction records.',
    topics: ['Backend services', 'API integration', 'Data pipelines'],
  },
  {
    employer: 'iAGNI FZ LLC',
    role: 'Power Platform & Automation Intern',
    dates: 'June 2025 – July 2025',
    location: 'Dubai, UAE · Remote',
    description:
      'I worked with a global remote team to develop a project management app and automate enterprise workflows.',
    details:
      'I used Power Apps, Power Pages and Power Automate. I also built responsive dashboards with HTML, CSS and JavaScript.',
    topics: ['Power Platform', 'Automation', 'Dashboards'],
  },
]

export const about = {
  bio: 'I’m Ramesh, a Computer Science Engineering student at University College of Engineering, Arni. I’m interested in how Python, backend systems and AI can make everyday tasks easier.',
  interests:
    'My work spans research tools, full-stack web apps and workflow automation. I’m looking for an entry-level role where I can keep building in these areas.',
  skills: [
    { group: 'Programming', items: ['Python', 'JavaScript'] },
    { group: 'Frontend', items: ['HTML', 'CSS', 'React'] },
    { group: 'Backend', items: ['Node.js', 'FastAPI', 'REST APIs'] },
    { group: 'Database', items: ['MySQL'] },
    { group: 'Artificial Intelligence', items: ['RAG', 'Semantic Search', 'Gemini API'] },
    { group: 'Automation', items: ['Power Apps', 'Power Pages', 'Power Automate', 'SharePoint'] },
    { group: 'Development Tools', items: ['Git', 'GitHub', 'VS Code'] },
  ],
  degree: {
    dates: '2023–2027',
    title: 'B.E. Computer Science Engineering',
    institution: 'University College of Engineering, Arni',
    status: 'In progress',
    cgpa: 8.02,
    semester: 7,
  },
  school: {
    dates: '2022–2023',
    institution: 'Government Boys Higher Secondary School',
    location: 'Kadathur-Dharmapuri',
    result: 'Higher Secondary Certificate (HSC) · 85%',
  },
  certification: {
    year: '2026',
    program: 'TCS Youth Employment Program',
    subject: 'Digital Technologies & Professional Communication',
  },
  leadership: {
    role: 'Technical Coordinator',
    event: 'College Symposium',
    participants: 200,
    description:
      'I coordinated technical events and coding competitions for 200+ participants, working with 8+ faculty members and student teams.',
  },
}

export interface Project {
  id: 'research' | 'workflow' | 'events'
  title: string
  subtitle?: string
  year?: string
  summary: string
  stack: string[]
  problem: string
  approach: string
  architecture: string[]
  features: string[]
  outcome: string
  github?: string
}

export const projects: Project[] = [
  {
    id: 'research',
    title: 'Research AI',
    subtitle: 'Intelligent Research Paper Assistant',
    summary:
      'I built a Python assistant that finds relevant passages in research papers and uses that evidence to answer questions.',
    stack: ['Python', 'RAG', 'Google Gemini API', 'Semantic Search', 'Document Processing'],
    problem:
      'A question about a paper often depends on one sentence buried in the document. Finding that sentence matters as much as getting an answer.',
    approach:
      'I used retrieval-augmented generation (RAG). I process each paper in Python, use semantic search to find passages related to the question, then send those passages and the question to the Google Gemini API.',
    architecture: ['Document', 'Processing', 'Semantic search', 'Evidence', 'Gemini answer'],
    features: [
      'Document processing',
      'Passage retrieval by meaning',
      'Context-aware question answering',
    ],
    outcome: 'The assistant answers questions using evidence retrieved from the paper.',
  },
  {
    id: 'workflow',
    title: 'Internship Workflow Automation System',
    summary:
      'I built an application workflow that takes an internship request from submission through HR review to an email with the decision and reason.',
    stack: ['Power Apps', 'Power Automate', 'SharePoint'],
    problem:
      'An internship request needs dates, a domain choice and a review decision. Applicants also need to know the reason for that decision.',
    approach:
      'I used Power Apps to collect applications, stored requests in SharePoint and used Power Automate to send an email after HR recorded a decision.',
    architecture: ['Power Apps', 'SharePoint', 'HR review', 'Power Automate'],
    features: [
      'Application and date capture',
      'Approval and rejection paths',
      'Decision emails with reasons',
    ],
    outcome:
      'The workflow stores applications centrally and sends the appropriate email for either decision.',
  },
  {
    id: 'events',
    title: 'Full-Stack Event Management System',
    year: '2025',
    summary:
      'I built a responsive platform with 5+ modules, including authentication, dashboards and event analytics.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MySQL'],
    problem:
      'Event organizers need to create and review events while participants need a way to find relevant listings and manage their profiles.',
    approach:
      'I built a responsive interface with HTML, CSS and JavaScript, connected it to a Node.js backend and used MySQL for storage.',
    architecture: ['Web interface', 'Node.js', 'MySQL'],
    features: [
      'Event creation and filtering',
      'Authentication and session handling',
      'User profiles and dashboards',
      'Event analytics',
    ],
    outcome:
      'The platform brings event discovery, account management and analytics together in a single web application.',
  },
]

export const focus = [
  ['Current focus', 'AI applications and backend engineering'],
  ['Learning interests', 'Python, databases and intelligent systems'],
  ['Featured build', 'Research AI'],
  ['Career focus', 'Entry-level software development and AI roles'],
]

export const usage: Record<string, string> = {
  Python: 'I used Python to process research papers and retrieve relevant passages.',
  RAG: 'Research AI combines passage retrieval with answer generation so the model can use evidence from the paper.',
  'Gemini API': 'I sent the question and retrieved passages to Gemini to generate an answer.',
  'Semantic Search': 'I searched by meaning to find passages related to the question.',
  'Power Apps': 'I built the internship application form to capture a domain choice and dates.',
  'Power Automate':
    'I automated the email that tells applicants whether HR approved or rejected their request and why.',
  SharePoint: 'I stored internship requests in SharePoint for HR review.',
  JavaScript: 'I used JavaScript in the event interface and in responsive dashboards at iAGNI.',
  'Node.js': 'I connected the event management interface to backend services built with Node.js.',
  MySQL: 'I used MySQL for persistent storage in the event management system.',
}
