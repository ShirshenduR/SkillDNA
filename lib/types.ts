export type InputSource = 'resume' | 'github' | 'both';
export type SkillSource = 'resume' | 'github' | 'both';
export type SkillCategory = 'language' | 'framework' | 'tool' | 'concept';
export type NodeCategory = SkillCategory | 'adjacent';
export type Seniority = 'Junior' | 'Mid' | 'Senior' | 'Staff' | 'Principal';
export type ResumeVsRealityGrade = 'A' | 'B' | 'C' | 'D' | 'F';
export type InterviewQuestionTag = 'VERIFY CLAIM' | 'HIDDEN SKILL' | 'DEEP DIVE' | 'GROWTH SIGNAL';
export type AnalysisStatus = 'idle' | 'uploading-resume' | 'parsing-resume' | 'fetching-github' | 'analyzing' | 'cross-referencing' | 'done' | 'error';

export interface ResumeEducation {
  degree: string;
  institution: string;
  year: string | null;
  gpa: string | null;
}

export interface ResumeCertification {
  name: string;
  issuer: string;
  year: string | null;
}

export interface ResumeWorkExperience {
  company: string;
  title: string;
  startDate: string;
  endDate: string;
  keyResponsibility: string;
}

export interface ResumeQualityBreakdown {
  completeness: number;
  clarity: number;
  atsCompatibility: number;
  keywordDensity: number;
  redFlagsCount: number;
}

export interface ResumeData {
  name: string | null;
  email: string | null;
  phone: string | null;
  location: string | null;
  linkedinUrl: string | null;
  githubUrl: string | null;
  portfolioUrl: string | null;
  currentTitle: string | null;
  totalExperienceYears: number | null;
  education: ResumeEducation[];
  certifications: ResumeCertification[];
  workExperience: ResumeWorkExperience[];
  skillsClaimedOnResume: string[];
  resumeQualityBreakdown: ResumeQualityBreakdown;
  redFlags: string[];
}

export interface VerifiedClaim {
  skill: string;
  resumeClaim: string;
  githubEvidence: string;
}

export interface UnverifiedClaim {
  skill: string;
  resumeClaim: string;
  note: string;
}

export interface GitHubSkillNotOnResume {
  skill: string;
  githubEvidence: string;
  note: string;
}

export interface CrossReference {
  verifiedClaims: VerifiedClaim[];
  unverifiedClaims: UnverifiedClaim[];
  githubSkillsNotOnResume: GitHubSkillNotOnResume[];
  crossReferenceSummary: string;
  claimVerificationRate: number;
  resumeVsRealitySummary: string;
}

export interface Skill {
  name: string;
  proficiency: number;
  category: SkillCategory;
  source: SkillSource;
  evidenceSnippet: string;
}

export interface GraphNode {
  id: string;
  label: string;
  proficiency: number;
  category: NodeCategory;
  source: SkillSource | null;
  isAdjacent: boolean;
  x?: number;
  y?: number;
}

export interface GraphLink {
  source: string;
  target: string;
  strength: number;
  type: 'current' | 'adjacency';
}

export interface SkillGraph {
  nodes: GraphNode[];
  links: GraphLink[];
}

export interface InterviewQuestion {
  question: string;
  rationale: string;
  source: 'resume' | 'github' | 'cross-reference';
  tag: InterviewQuestionTag;
}

export interface SkillDNAResult {
  candidateId: string;
  candidateName: string;
  githubUsername: string | null;
  inferredTitle: string;
  inferredSeniority: Seniority;
  inputSources: InputSource;

  scores: {
    velocityScore: number;
    roleFitScore: number;
    hiddenGemScore: number;
    overallScore: number;
    isHiddenGem: boolean;
    resumeQualityScore: number | null;
    claimVerificationRate: number | null;
    signalAlignmentScore: number | null;
    resumeVsRealityGrade: ResumeVsRealityGrade | null;
  };

  profileHighlights: {
    totalRepos: number | null;
    totalStars: number | null;
    languagesCount: number | null;
    yearsOnGitHub: number | null;
    yearsExperience: number | null;
    topProjectName: string | null;
    mostImpressiveFact: string;
    avatarUrl?: string;
  };

  resumeData: ResumeData | null;
  crossReference: CrossReference | null;

  skills: Skill[];
  skillGraph: SkillGraph;

  roleFit: {
    matchedSkills: string[];
    skillGaps: string[];
    timeToReady: string;
    fitSummary: string;
    resumeMatchedKeywords: string[];
    githubMatchedSignals: string[];
  };

  learningTrajectory: string[];

  insights: {
    whyHire: string[];
    watchOutFor: string[];
    interviewQuestions: InterviewQuestion[];
    hiringManagerSummary: string;
  };

  velocityEvidence: string;
  hiddenGemEvidence: string;
  analyzedAt: string;
}

export interface ResumeParseResult {
  success: boolean;
  extractedText: string;
  extractionMethod: string;
  characterCount: number;
  quickFields: {
    name: string | null;
    email: string | null;
    phone: string | null;
    location: string | null;
    linkedinUrl: string | null;
    githubUrl: string | null;
    portfolioUrl: string | null;
    currentTitle: string | null;
    totalExperienceYears: number | null;
    education: ResumeEducation[];
    topSkillsRaw: string[];
    hasGitHub: boolean;
    hasLinkedIn: boolean;
  };
  fileName: string;
  fileSize: number;
  mimeType: string;
}

export interface GitHubProfile {
  login: string;
  name: string;
  bio: string;
  location: string;
  avatarUrl: string;
  publicRepos: number;
  followers: number;
  totalStars: number;
  yearsOnGitHub: number;
  languageDistribution: Record<string, number>;
  languagesCount: number;
  topRepos: Repo[];
  allRepos: Repo[];
  recentActivity: { pushCount: number; lastActiveDate: string };
}

export interface Repo {
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  topics: string[];
  updatedAt: string;
  isForked: boolean;
}

export interface ComparisonResult {
  winner: 'candidateA' | 'candidateB' | 'tie';
  winnerName: string;
  winnerReason: string;
  recommendation: string;
  differentiators: Array<{
    metric: string;
    candidateAValue: string;
    candidateBValue: string;
    winner: 'A' | 'B' | 'tie';
  }>;
}

export interface AnalyzeFormData {
  githubUrl: string;
  jobDescription: string;
  candidateName: string;
  additionalContext: string;
  deepMode: boolean;
  claimVerificationMode: boolean;
  hiddenGemDetection: boolean;
}
