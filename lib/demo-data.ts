import type { SkillDNAResult } from './types';

export const DEMO_RESULT: SkillDNAResult = {
  candidateId: 'priya-sharma-20260320',
  candidateName: 'Priya Sharma',
  githubUsername: 'priyasharma-dev',
  inferredTitle: 'Senior Full-Stack Engineer',
  inferredSeniority: 'Senior',
  inputSources: 'both',

  scores: {
    velocityScore: 84,
    roleFitScore: 89,
    hiddenGemScore: 78,
    overallScore: 86,
    isHiddenGem: true,
    resumeQualityScore: 72,
    claimVerificationRate: 68,
    signalAlignmentScore: 74,
    resumeVsRealityGrade: 'B',
  },

  profileHighlights: {
    totalRepos: 47,
    totalStars: 312,
    languagesCount: 8,
    yearsOnGitHub: 5,
    yearsExperience: 6,
    topProjectName: 'nexus-dashboard',
    mostImpressiveFact: 'Built a real-time collaborative dashboard used by 2,000+ daily active users with WebSocket-based state synchronization',
    avatarUrl: 'https://avatars.githubusercontent.com/u/583231?v=4',
  },

  resumeData: {
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+91 98765 43210',
    location: 'Bangalore, India',
    linkedinUrl: 'https://linkedin.com/in/priyasharma-dev',
    githubUrl: 'https://github.com/priyasharma-dev',
    portfolioUrl: 'https://priyasharma.dev',
    currentTitle: 'Senior Software Engineer',
    totalExperienceYears: 6,
    education: [
      {
        degree: 'B.Tech in Computer Science',
        institution: 'IIT Kanpur',
        year: '2018',
        gpa: '8.7/10',
      },
    ],
    certifications: [
      { name: 'AWS Solutions Architect Associate', issuer: 'Amazon Web Services', year: '2023' },
      { name: 'Google Cloud Professional Developer', issuer: 'Google', year: '2022' },
      { name: 'MongoDB Certified Developer', issuer: 'MongoDB University', year: '2021' },
    ],
    workExperience: [
      {
        company: 'Razorpay',
        title: 'Senior Software Engineer',
        startDate: 'Jan 2023',
        endDate: 'Present',
        keyResponsibility: 'Led migration of payment gateway microservices to event-driven architecture, reducing latency by 40%',
      },
      {
        company: 'Flipkart',
        title: 'Software Engineer',
        startDate: 'Jul 2019',
        endDate: 'Apr 2022',
        keyResponsibility: 'Built real-time inventory management system handling 50K+ SKU updates per minute during sale events',
      },
    ],
    skillsClaimedOnResume: [
      'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker',
      'AWS', 'Kubernetes', 'Terraform', 'Redis', 'GraphQL',
      'Python', 'MongoDB', 'Kafka', 'Next.js',
    ],
    resumeQualityBreakdown: {
      completeness: 85,
      clarity: 78,
      atsCompatibility: 68,
      keywordDensity: 72,
      redFlagsCount: 1,
    },
    redFlags: [
      'Employment gap of 8 months between Flipkart (Apr 2022) and Razorpay (Jan 2023) — not explained on resume',
    ],
  },

  crossReference: {
    verifiedClaims: [
      {
        skill: 'React',
        resumeClaim: 'Listed as primary frontend framework with 4+ years experience',
        githubEvidence: 'Found in 12 repositories, 890+ commits, including nexus-dashboard (main project)',
      },
      {
        skill: 'TypeScript',
        resumeClaim: 'Listed as primary language for all frontend work',
        githubEvidence: 'TypeScript is #2 language by LOC, used in 18 repos with strict mode enabled',
      },
      {
        skill: 'Node.js',
        resumeClaim: 'Backend development for microservices',
        githubEvidence: 'Found in 8 repositories including API servers and CLI tools, 340+ commits',
      },
      {
        skill: 'PostgreSQL',
        resumeClaim: 'Primary database for payment systems',
        githubEvidence: 'SQL migrations found in 3 repos, Prisma schemas reference PostgreSQL',
      },
      {
        skill: 'Docker',
        resumeClaim: 'Container orchestration for microservices',
        githubEvidence: 'Dockerfiles found in 15 repos, docker-compose setups in 4 projects',
      },
      {
        skill: 'AWS',
        resumeClaim: 'Cloud infrastructure and deployment',
        githubEvidence: 'AWS CDK stacks found in 2 repos, S3/Lambda references in 5 projects',
      },
    ],
    unverifiedClaims: [
      {
        skill: 'Kubernetes',
        resumeClaim: 'Listed as experienced in K8s cluster management',
        note: 'No Kubernetes manifests, Helm charts, or K8s-related code found in any repository. Worth probing in interview — may be used in private/company repos.',
      },
      {
        skill: 'Terraform',
        resumeClaim: 'Infrastructure as code for cloud resources',
        note: 'No .tf files or Terraform references found. Possible experience in company-internal repos not visible on GitHub.',
      },
      {
        skill: 'Redis',
        resumeClaim: 'Caching layer for high-traffic systems',
        note: 'No Redis client libraries or configuration found in public repositories. Could be used in private company codebases.',
      },
    ],
    githubSkillsNotOnResume: [
      {
        skill: 'Rust',
        githubEvidence: 'Active in 6 repos with 200+ commits, including a high-performance WebSocket server',
        note: 'Significant Rust expertise not mentioned anywhere on resume — underrepresented skill',
      },
      {
        skill: 'WebAssembly',
        githubEvidence: 'WASM compilation targets in 2 Rust projects, browser-based WASM demos',
        note: 'Cutting-edge skill completely absent from resume',
      },
      {
        skill: 'GraphQL',
        githubEvidence: 'GraphQL schemas and resolvers in 4 repos, Apollo Server implementations',
        note: 'Active use of GraphQL not highlighted on resume despite strong GitHub evidence',
      },
      {
        skill: 'Bun',
        githubEvidence: 'Recent repos using Bun runtime and bunx, indicates early adopter behavior',
        note: 'Early Bun adoption shows technology curiosity — not on resume as it is very new',
      },
    ],
    crossReferenceSummary: 'Priya\'s resume is largely accurate for her core stack (React, TypeScript, Node.js), with strong GitHub evidence backing 6 of 14 claimed skills. However, 3 infrastructure-related claims (Kubernetes, Terraform, Redis) have no public GitHub evidence, and 4 significant skills visible on GitHub — including Rust and WebAssembly — are completely absent from her resume.',
    claimVerificationRate: 67,
    resumeVsRealitySummary: 'Overall signal alignment is moderate (B grade). The core development skills are well-verified, but infrastructure claims need interview verification. The bigger story is what\'s missing from the resume — Priya\'s GitHub reveals a systems programming enthusiast with Rust/WASM skills that could be a major asset for performance-critical work.',
  },

  skills: [
    { name: 'React', proficiency: 92, category: 'framework', source: 'both', evidenceSnippet: 'Primary framework in 12 repos + resume claims 4yr experience' },
    { name: 'TypeScript', proficiency: 90, category: 'language', source: 'both', evidenceSnippet: '#2 language on GitHub, strict mode, resume confirms' },
    { name: 'Node.js', proficiency: 85, category: 'framework', source: 'both', evidenceSnippet: '8 repos with Node.js backends + resume microservices experience' },
    { name: 'Rust', proficiency: 72, category: 'language', source: 'github', evidenceSnippet: '6 repos, 200+ commits, WebSocket server — NOT on resume' },
    { name: 'PostgreSQL', proficiency: 78, category: 'tool', source: 'both', evidenceSnippet: 'Prisma schemas + resume payment system experience' },
    { name: 'Docker', proficiency: 80, category: 'tool', source: 'both', evidenceSnippet: 'Dockerfiles in 15 repos + resume claims container orchestration' },
    { name: 'AWS', proficiency: 75, category: 'tool', source: 'both', evidenceSnippet: 'CDK stacks + S3/Lambda + AWS certification on resume' },
    { name: 'Python', proficiency: 65, category: 'language', source: 'resume', evidenceSnippet: 'Listed on resume, minimal GitHub evidence (2 small repos)' },
    { name: 'Next.js', proficiency: 82, category: 'framework', source: 'both', evidenceSnippet: 'Used in nexus-dashboard + portfolio site + resume mentions' },
    { name: 'WebAssembly', proficiency: 58, category: 'concept', source: 'github', evidenceSnippet: 'WASM targets in 2 Rust projects — NOT on resume' },
    { name: 'Kubernetes', proficiency: 45, category: 'tool', source: 'resume', evidenceSnippet: 'Resume claims experience — no GitHub evidence found' },
    { name: 'GraphQL', proficiency: 70, category: 'framework', source: 'github', evidenceSnippet: 'Schemas + Apollo Server in 4 repos — NOT on resume' },
    { name: 'Kafka', proficiency: 60, category: 'tool', source: 'resume', evidenceSnippet: 'Resume mentions event-driven architecture with Kafka at Razorpay' },
  ],

  skillGraph: {
    nodes: [
      { id: 'react', label: 'React', proficiency: 92, category: 'framework', source: 'both', isAdjacent: false },
      { id: 'typescript', label: 'TypeScript', proficiency: 90, category: 'language', source: 'both', isAdjacent: false },
      { id: 'nodejs', label: 'Node.js', proficiency: 85, category: 'framework', source: 'both', isAdjacent: false },
      { id: 'nextjs', label: 'Next.js', proficiency: 82, category: 'framework', source: 'both', isAdjacent: false },
      { id: 'rust', label: 'Rust', proficiency: 72, category: 'language', source: 'github', isAdjacent: false },
      { id: 'postgresql', label: 'PostgreSQL', proficiency: 78, category: 'tool', source: 'both', isAdjacent: false },
      { id: 'docker', label: 'Docker', proficiency: 80, category: 'tool', source: 'both', isAdjacent: false },
      { id: 'aws', label: 'AWS', proficiency: 75, category: 'tool', source: 'both', isAdjacent: false },
      { id: 'python', label: 'Python', proficiency: 65, category: 'language', source: 'resume', isAdjacent: false },
      { id: 'graphql', label: 'GraphQL', proficiency: 70, category: 'framework', source: 'github', isAdjacent: false },
      { id: 'wasm', label: 'WebAssembly', proficiency: 58, category: 'concept', source: 'github', isAdjacent: false },
      { id: 'kubernetes', label: 'Kubernetes', proficiency: 45, category: 'tool', source: 'resume', isAdjacent: false },
      { id: 'kafka', label: 'Kafka', proficiency: 60, category: 'tool', source: 'resume', isAdjacent: false },
      { id: 'mongodb', label: 'MongoDB', proficiency: 62, category: 'tool', source: 'resume', isAdjacent: false },
      { id: 'redis', label: 'Redis', proficiency: 40, category: 'tool', source: 'resume', isAdjacent: false },
      { id: 'prisma', label: 'Prisma', proficiency: 74, category: 'framework', source: 'github', isAdjacent: false },
      { id: 'tailwind', label: 'Tailwind', proficiency: 78, category: 'framework', source: 'github', isAdjacent: false },
      { id: 'bun', label: 'Bun', proficiency: 35, category: 'tool', source: 'github', isAdjacent: false },
      // Adjacent / learnable nodes
      { id: 'deno', label: 'Deno', proficiency: 20, category: 'adjacent', source: null, isAdjacent: true },
      { id: 'svelte', label: 'Svelte', proficiency: 15, category: 'adjacent', source: null, isAdjacent: true },
      { id: 'golang', label: 'Go', proficiency: 18, category: 'adjacent', source: null, isAdjacent: true },
      { id: 'azure', label: 'Azure', proficiency: 12, category: 'adjacent', source: null, isAdjacent: true },
    ],
    links: [
      { source: 'react', target: 'typescript', strength: 0.95, type: 'current' },
      { source: 'react', target: 'nextjs', strength: 0.9, type: 'current' },
      { source: 'react', target: 'tailwind', strength: 0.7, type: 'current' },
      { source: 'react', target: 'graphql', strength: 0.6, type: 'current' },
      { source: 'typescript', target: 'nodejs', strength: 0.85, type: 'current' },
      { source: 'typescript', target: 'nextjs', strength: 0.85, type: 'current' },
      { source: 'nodejs', target: 'postgresql', strength: 0.7, type: 'current' },
      { source: 'nodejs', target: 'mongodb', strength: 0.6, type: 'current' },
      { source: 'nodejs', target: 'prisma', strength: 0.75, type: 'current' },
      { source: 'nodejs', target: 'kafka', strength: 0.5, type: 'current' },
      { source: 'nodejs', target: 'redis', strength: 0.4, type: 'current' },
      { source: 'nodejs', target: 'docker', strength: 0.65, type: 'current' },
      { source: 'docker', target: 'kubernetes', strength: 0.5, type: 'current' },
      { source: 'docker', target: 'aws', strength: 0.7, type: 'current' },
      { source: 'aws', target: 'kubernetes', strength: 0.4, type: 'current' },
      { source: 'rust', target: 'wasm', strength: 0.8, type: 'current' },
      { source: 'rust', target: 'typescript', strength: 0.3, type: 'current' },
      { source: 'python', target: 'postgresql', strength: 0.5, type: 'current' },
      { source: 'python', target: 'aws', strength: 0.4, type: 'current' },
      { source: 'graphql', target: 'prisma', strength: 0.6, type: 'current' },
      { source: 'graphql', target: 'nodejs', strength: 0.7, type: 'current' },
      { source: 'nextjs', target: 'prisma', strength: 0.65, type: 'current' },
      { source: 'bun', target: 'nodejs', strength: 0.5, type: 'current' },
      { source: 'bun', target: 'typescript', strength: 0.5, type: 'current' },
      // Adjacent links
      { source: 'nodejs', target: 'deno', strength: 0.3, type: 'adjacency' },
      { source: 'react', target: 'svelte', strength: 0.25, type: 'adjacency' },
      { source: 'rust', target: 'golang', strength: 0.35, type: 'adjacency' },
      { source: 'aws', target: 'azure', strength: 0.3, type: 'adjacency' },
    ],
  },

  roleFit: {
    matchedSkills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'Next.js'],
    skillGaps: ['Kubernetes (unverified)', 'Terraform (unverified)', 'CI/CD pipeline expertise'],
    timeToReady: '~3 months to close infrastructure gaps',
    fitSummary: 'Priya is an exceptionally strong match for a Senior Full-Stack Engineer role. Her core web development stack is deeply verified across both resume and GitHub, with particular strength in React/TypeScript. The main gap is in infrastructure automation (Kubernetes, Terraform), where resume claims lack GitHub verification.',
    resumeMatchedKeywords: ['React', 'TypeScript', 'Node.js', 'microservices', 'event-driven', 'PostgreSQL', 'AWS'],
    githubMatchedSignals: ['Active React ecosystem contributor', 'TypeScript strict mode adoption', 'Docker-first development', 'API design patterns'],
  },

  learningTrajectory: [
    'Adopted Rust for systems programming in 2023, building performance-critical WebSocket servers',
    'Transitioned from JavaScript to strict TypeScript across all projects within 8 months',
    'Early adopter of Bun runtime, experimenting with it in recent repositories since Q4 2025',
  ],

  insights: {
    whyHire: [
      'Rare combination of full-stack web expertise (React/Node) with systems programming skills (Rust/WASM) — can optimize at both the application and runtime level',
      'Proven track record at scale: payment systems at Razorpay (latency-critical), inventory at Flipkart (throughput-critical)',
      'GitHub reveals a genuine technologist — exploring Rust, WebAssembly, and Bun beyond job requirements shows intrinsic motivation',
    ],
    watchOutFor: [
      'Infrastructure claims (Kubernetes, Terraform, Redis) are unverified on GitHub — these may be overstated or limited to basic usage in company environments',
      '8-month unexplained employment gap between Flipkart and Razorpay — worth a neutral, open-ended conversation about this period',
    ],
    interviewQuestions: [
      {
        question: 'You list Kubernetes experience on your resume, but I don\'t see K8s configurations in your public repos. Can you walk me through a specific cluster you managed and the challenges you faced?',
        rationale: 'Tests depth of claimed Kubernetes experience that has no public GitHub evidence',
        source: 'cross-reference',
        tag: 'VERIFY CLAIM',
      },
      {
        question: 'I noticed several Rust projects on your GitHub including a WebSocket server, but this isn\'t mentioned on your resume. What drew you to Rust and how has it influenced your approach to Node.js development?',
        rationale: 'Explores hidden GitHub skill and cross-pollination between languages',
        source: 'github',
        tag: 'HIDDEN SKILL',
      },
      {
        question: 'Your nexus-dashboard project has real-time collaboration features with WebSocket state sync. Walk me through the architecture decisions — how did you handle conflict resolution and what would you change?',
        rationale: 'Deep dive into their most impressive project to assess architectural thinking',
        source: 'github',
        tag: 'DEEP DIVE',
      },
    ],
    hiringManagerSummary: 'Priya Sharma is a strong Senior Full-Stack Engineer candidate with verified expertise in React, TypeScript, and Node.js across both her resume and 47 GitHub repositories. Her GitHub reveals additional Rust and WebAssembly skills not mentioned on her resume, suggesting she undersells herself. Three infrastructure-related resume claims (Kubernetes, Terraform, Redis) lack public evidence and warrant interview verification, but her core stack alignment is excellent at 89% role fit.',
  },

  velocityEvidence: 'Priya adopted TypeScript strict mode across all projects within 8 months of starting, and picked up Rust for systems programming in 2023 — writing a production-quality WebSocket server within her first year. Her recent repos show early Bun runtime experimentation, indicating continuous technology exploration.',
  hiddenGemEvidence: 'Despite having brand-name companies on her resume (Razorpay, Flipkart, IIT Kanpur), Priya qualifies as a hidden gem because her resume significantly underrepresents her actual capabilities. Her Rust/WebAssembly skills and GraphQL expertise — visible only on GitHub — reveal a systems-level thinker that no ATS keyword filter would catch.',
  analyzedAt: new Date().toISOString(),
};
