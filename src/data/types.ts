export type VerificationStatus = "verified" | "pending_user_input";

export type ProjectVisibility = "featured" | "hidden";

export type ShowcaseProjectId =
  | "arth"
  | "astra-os"
  | "anvaya"
  | "flyrank"
  | "instant-mechanic"
  | "innovahub";

export type JourneyProjectId = "kbc" | "hospital" | ShowcaseProjectId;

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  isPlaceholder?: boolean;
}

export interface ProjectDecision {
  title: string;
  decision: string;
  tradeoff: string;
}

export interface ProjectModuleNode {
  id: string;
  label: string;
  layer: string;
  detail: string;
  metric?: string;
}

export interface ProjectEntry {
  // Canonical registry identity fields
  id: ShowcaseProjectId;
  displayName: string;
  shortLabel: string;
  visibility: ProjectVisibility;
  repositoryName: string;
  repositoryUrl: string;
  route: `/${ShowcaseProjectId}`;
  category: string;
  shortDescription: string;
  status: string;
  liveUrl?: string | null;
  liveUrlStatus?: VerificationStatus;
  coverImage: string | null;

  // Synchronized compatibility fields
  slug: ShowcaseProjectId;
  title: string;
  subtitle: string;
  year: string;
  journeyOrder: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  showcaseOrder?: 1 | 2 | 3 | 4 | 5 | 6;
  tier: "flagship" | "secondary" | "journey-milestone";
  statusLabel: string;
  hasFullCaseStudy: boolean;
  repoUrl: string;
  summary: string;
  engineeringThesis: string;
  problemStatement: string;
  architectureOverview: string;
  invariants: string[];
  stack: string[];
  features: string[];
  decisions: ProjectDecision[];
  challenges: string[];
  architectureNodes: ProjectModuleNode[];
  screenshots: ProjectScreenshot[];
}

export interface JourneyMilestone {
  order: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  id: JourneyProjectId;
  slug: JourneyProjectId;
  displayName: string;
  title: string;
  year: string;
  eraTag: string;
  engineeringLeap: string;
  summary: string;
  stackHighlights: string[];
  repositoryName: string;
  repositoryUrl: string;
  repoUrl: string;
  caseStudyId?: ShowcaseProjectId;
}

export type ExperienceId =
  | "iic-leadership"
  | "iic-backend"
  | "flyrank-ai"
  | "supanova-labs";

export type ExperienceTrack = "leadership" | "engineering";

export interface DocEngineSummary {
  title: string;
  summary: string;
  capabilities: string[];
  implementationStack: string[];
}

export interface ExperienceContributionItem {
  title: string;
  detail: string;
}

export interface ExperienceRecord {
  order: 1 | 2 | 3 | 4;
  id: ExperienceId;
  indexLabel: string;
  organization: string;
  role: string;
  subtitle?: string;
  period: string;
  track: ExperienceTrack;
  summary: string;
  highlights: string[];
  structuredContributions?: ExperienceContributionItem[];
  progression?: string[];
  ownershipBoundary?: string;
  confidentialityNote?: string;
  docEngine?: DocEngineSummary;
  technologies?: string[];
  caseStudyId?: ShowcaseProjectId;
  credentialUrl?: string;
  boundaryNotes?: string[];
}

export type CredentialKind =
  | "Formal Institutional Training"
  | "Hackathon Participation"
  | "Learning Program Completion"
  | "Course Completion";

export interface CredentialRecord {
  id: string;
  order: number;
  issuer: string;
  title: string;
  kind: CredentialKind;
  dateLabel: string;
  verifiedDetail: string;
  previewSrc: string;
  alt: string;
  verifyUrl: string;
}
