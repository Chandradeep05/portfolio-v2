import type { CredentialRecord } from "./types";

/**
 * Curated Full Showcase Credentials (strictly 6 verified certificates).
 * Every title, issuer, date, hour/session count, and ID is taken verbatim
 * from the inspected certificate artifact. Excluded certificates remain preserved
 * in asset storage without being rendered in the public gallery.
 */
export const FEATURED_CREDENTIALS: CredentialRecord[] = [
  {
    id: "ia-advanced-level",
    order: 1,
    issuer: "Ministry of Education's Innovation Cell & AICTE",
    title: "Innovation Ambassador (IA) Training — Advanced Level",
    kind: "Formal Institutional Training",
    dateLabel: "31 August 2026 · IIC 2025–26",
    verifiedDetail:
      "16 sessions · 30 contact hours · Online Mode · ID: IA/Advanced/1084850",
    previewSrc: "/images/credentials/ia-advanced.jpg",
    alt: "MoE's Innovation Cell and AICTE Innovation Ambassador Advanced Level certificate awarded to Chandradeep Saxena",
    verifyUrl:
      "https://drive.google.com/file/d/1ZKY4KhO3ZH6wH9SHw0-hYEZcy83wm-lr/view?usp=drive_link",
  },
  {
    id: "wemakedevs-graph-hacks",
    order: 2,
    issuer: "WeMakeDevs · Powered by FalkorDB",
    title: "Graph Hacks: Context for AI Agents — Certificate of Participation",
    kind: "Hackathon Participation",
    dateLabel: "15–18 October 2026 · Issued 1 Dec 2026",
    verifiedDetail:
      "Participant credential (not a winning award) · Theme: Context for AI Agents · ID: KM8P68F95G",
    previewSrc: "/images/projects/anvaya/graph-hacks-certificate.jpg",
    alt: "WeMakeDevs powered by FalkorDB Graph Hacks 2026 Certificate of Participation awarded to Chandradeep Saxena",
    verifyUrl:
      "https://drive.google.com/file/d/18Qt4dWeZtyv1SdDifjQZcMc5ITHFrvwE/view?usp=drive_link",
  },
  {
    id: "agnirva-ai-internship",
    order: 3,
    issuer: "Agnirva (Framewirk Internet OPC Pvt Ltd)",
    title: "Agnirva AI Internship Program — Certificate of Completion",
    kind: "Learning Program Completion",
    dateLabel: "27 February – 26 March 2026",
    verifiedDetail: "Certificate states 100+ hours of learning · Practical AI program completion",
    previewSrc: "/images/credentials/agnirva-ai-internship.jpg",
    alt: "Agnirva AI Internship Program Certificate of Completion for 100+ hours of learning awarded to Chandradeep Saxena",
    verifyUrl:
      "https://drive.google.com/file/d/1I7Ct3HQj9baCyjqDEGjY5w6sOXcNuiMK/view?usp=drive_link",
  },
  {
    id: "anthropic-ai-fluency",
    order: 4,
    issuer: "Anthropic (with UCC, Ringling, HEA & National Forum)",
    title: "AI Fluency: Framework & Foundations",
    kind: "Course Completion",
    dateLabel: "Certificate of Completion",
    verifiedDetail: "Self-paced course completion in Anthropic's AI Fluency curriculum",
    previewSrc: "/images/credentials/anthropic-ai-fluency.png",
    alt: "Anthropic Certificate of Completion for AI Fluency: Framework & Foundations awarded to Chandradeep Saxena",
    verifyUrl:
      "https://drive.google.com/file/d/1AuCT8YYVdVVhEG0bii1zF7KYYlEhps2D/view?usp=drive_link",
  },
  {
    id: "anthropic-intro-mcp",
    order: 5,
    issuer: "Anthropic",
    title: "Introduction to Model Context Protocol",
    kind: "Course Completion",
    dateLabel: "Certificate of Completion",
    verifiedDetail: "Course completion covering Model Context Protocol concepts and workflows",
    previewSrc: "/images/credentials/anthropic-intro-mcp.png",
    alt: "Anthropic Certificate of Completion for Introduction to Model Context Protocol awarded to Chandradeep Saxena",
    verifyUrl:
      "https://drive.google.com/file/d/1RL66_CoKjiiYY77510jjhrEwW871yJiz/view?usp=drive_link",
  },
  {
    id: "ibm-intro-rag",
    order: 6,
    issuer: "IBM SkillsBuild",
    title: "Introduction to Retrieval Augmented Generation",
    kind: "Course Completion",
    dateLabel: "27 August 2025",
    verifiedDetail: "1 hr 30 mins · Course Code: ALM-COURSE_3825461 · IBM SkillsBuild",
    previewSrc: "/images/credentials/ibm-intro-rag.png",
    alt: "IBM SkillsBuild Completion Certificate for Introduction to Retrieval Augmented Generation awarded to Chandradeep Saxena",
    verifyUrl:
      "https://drive.google.com/file/d/19sUZFJccCSEPAAbrB_4GyvYLm21t9CfV/view?usp=drive_link",
  },
];
