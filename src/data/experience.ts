import type { ExperienceRecord } from "./types";

const IIC_ORGANIZATION = "Institution's Innovation Council (IIC), GTBIT";

/**
 * Canonical 4-card Experience & Leadership Architecture (Locked):
 * 01. IIC-GTBIT — Student Vice President · Management & Outreach
 * 02. IIC-GTBIT — Website Backend Development
 * 03. FlyRank AI — Backend AI Engineering
 * 04. SupanovaLabs — Builder Intern
 */
export const EXPERIENCE_CARDS: ExperienceRecord[] = [
  {
    order: 1,
    id: "iic-leadership",
    indexLabel: "01 / Institutional Leadership",
    organization: IIC_ORGANIZATION,
    role: "Student Vice President · Management & Outreach",
    period: "Recent VP Appointment · Following Outreach & Backend Work",
    track: "leadership",
    progression: [
      "Management & Outreach Member",
      "Platform Backend Developer",
      "Student Vice President",
    ],
    summary:
      "Progressed from Management & Outreach to Backend Developer for the official IIC-GTBIT platform and most recently Student Vice President—supporting institutional coordination, student-faculty engagement, event execution, and council onboarding.",
    highlights: [
      "Coordinated student engagement, institutional outreach, recruitment communication, and team accountability alongside faculty coordinators.",
      "Co-led the Prototype Validation, Value & Business Fit workshop (July 2026) and led handling and coordination for Wired for Innovation (October 2026).",
      "Completed all three MoE Innovation Cell & AICTE Innovation Ambassador tiers (Foundation, Advanced, Reskilling) while supporting innovation showcases and workshops.",
    ],
    structuredContributions: [
      {
        title: "Wired for Innovation (22 Oct 2026)",
        detail:
          "Led participant-facing handling, event communication, and coordination for the alumni/industry webinar (From Circuits to Robotics).",
      },
      {
        title: "Prototype Validation, Value & Business Fit (06 Jul 2026)",
        detail:
          "Co-led workshop execution helping students evaluate idea validation, value proposition, and business fit.",
      },
      {
        title: "IIC Orientation & Student-Faculty Coordination (27 Oct 2026)",
        detail:
          "Contributed to Orientation Program 2026 & Fun Games (40+ offline attendees), introducing students to IIC-GTBIT initiatives and innovation pathways.",
      },
      {
        title: "Problems to Possibilities & IGNITE-1.0 (2026)",
        detail:
          "Supported From Problems to Possibilities (31 Oct 2026) with Dept. of IT & CSE-DS and earned an appreciation certificate volunteering at Innovation Showcase (IGNITE-1.0, 19 Feb 2026).",
      },
      {
        title: "Ecosystem Dialogues & YUKTI Awareness",
        detail:
          "Participated in the Ideahive panel discussion (20 Aug 2026) and institutional webinars alongside IIC-GTBIT YUKTI repository awareness (23 students, 8 ideas, 7 innovations, and 1 startup submitted across the council).",
      },
      {
        title: "Core Onboarding & Recent VP Responsibilities",
        detail:
          "Contributed to core-team recruitment outreach, onboarding planning, and initiative coordination following the recent Student Vice President appointment.",
      },
    ],
  },
  {
    order: 2,
    id: "iic-backend",
    indexLabel: "02 / Website Backend Engineering",
    organization: IIC_ORGANIZATION,
    role: "Backend Developer — Official Website Platform",
    period: "Official IIC-GTBIT Digital Platform",
    track: "engineering",
    ownershipBoundary:
      "Developed the backend architecture and DocEngine subsystem. The frontend UI was built separately by another contributor.",
    summary:
      "Developed backend infrastructure and administrative workflows for the official IIC-GTBIT digital platform, including API development, database integration, external service integrations, and DocEngine — a personalized certificate-generation and distribution system.",
    highlights: [
      "Built modular REST APIs, server-side validation middleware, and protected authentication and authorization workflows for institutional operations.",
      "Implemented database-backed workflows using Supabase and PostgreSQL across events, registrations, member management, incubation submissions, and reports.",
      "Integrated Cloudinary for cloud media and document handling alongside Brevo transactional email delivery.",
    ],
    docEngine: {
      title: "DocEngine · Certificate Generation & Dispatch",
      summary:
        "Personalized certificate-generation and distribution subsystem handling CSV recipient ingestion, layout management, deterministic document IDs, PDF synthesis, email delivery, and bulk packaging.",
      capabilities: [
        "CSV Recipient Processing",
        "Template & Project Management",
        "Personalized PDF Generation",
        "Document Identifier Generation",
        "Email Distribution",
        "ZIP Packaging",
      ],
      implementationStack: ["csv-parse", "pdf-lib", "archiver", "Brevo"],
    },
    technologies: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Cloudinary",
      "Brevo",
    ],
  },
  {
    order: 3,
    id: "flyrank-ai",
    indexLabel: "03 / Backend Engineering Internship",
    organization: "FlyRank AI",
    role: "Back-End AI Engineering Intern",
    period: "July – September 2026",
    track: "engineering",
    summary:
      "Completed structured backend engineering assignments progressing from layered FastAPI and SQLite repository-pattern APIs to a SaaS Usage Metering & Billing capstone built with PostgreSQL, SQLAlchemy, Alembic, and Stripe webhooks.",
    highlights: [
      "Built foundational FastAPI REST APIs separated from parameterized SQLite persistence via repository abstractions in early internship assignments.",
      "Engineered the concluding SaaS Usage Metering & Billing capstone using SQLAlchemy ORM, PostgreSQL, and Alembic schema migrations.",
      "Implemented Stripe test-mode webhook processing, usage metering and billing workflows, and automated Pytest test suites.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "SQLite",
      "Alembic",
      "Stripe Webhooks",
      "Pytest",
    ],
    caseStudyId: "flyrank",
    credentialUrl:
      "https://drive.google.com/file/d/1hrbgUCfS1W3asaFgN8ZsWFPqxIvEsxRG/view?usp=drive_link",
    boundaryNotes: [
      "Distinguishes structured early repository-pattern SQLite assignments from the concluding metering and billing capstone repository.",
      "Verified via unit and integration Pytest suites using Stripe test-mode webhooks without claiming unverified production deployment telemetry.",
    ],
  },
  {
    order: 4,
    id: "supanova-labs",
    indexLabel: "04 / Active Remote Internship",
    organization: "SupanovaLabs",
    role: "Builder Intern",
    subtitle: "Backend Engineering & Business Systems Automation",
    period: "November 2026 – Present · Remote",
    track: "engineering",
    confidentialityNote: "Remote",
    summary:
      "Working on backend engineering and business systems automation, contributing to data integrations, operational visibility, and structured financial reporting.",
    highlights: [
      "Developing infrastructure for external data integration, operational visibility, and structured financial reporting.",
      "Focused on controlled data validation, safe execution boundaries, and dependency reliability across development workflows.",
      "Contributing iteratively through scoped engineering tasks, technical reviews, testing, and documentation.",
    ],
    structuredContributions: [
      {
        title: "Backend Systems Development",
        detail:
          "Worked on backend-supported systems designed to organize operational data, enable structured processing, and improve information visibility.",
      },
      {
        title: "API Integration",
        detail:
          "Developed and validated external data integrations in a development environment, working with authenticated access, data retrieval, and integration reliability.",
      },
      {
        title: "Data Processing & Validation",
        detail:
          "Worked on handling, validating, and structuring data across application workflows, with a focus on consistency and controlled processing.",
      },
      {
        title: "Financial Reporting Infrastructure",
        detail:
          "Contributed to the underlying data and engineering foundation for structured financial reporting and forward-looking reporting models.",
      },
      {
        title: "System Reliability & Safeguards",
        detail:
          "Worked on controlled execution, dependency handling, validation, and safe integration boundaries to reduce the risk of unintended system behaviour.",
      },
      {
        title: "Iterative Engineering Delivery",
        detail:
          "Worked through scoped engineering tasks, implementation refinement, technical reviews, testing, and documentation.",
      },
    ],
    technologies: [
      "Backend Engineering",
      "API Integration",
      "Data Processing",
      "Financial Systems Engineering",
      "Reporting Infrastructure",
      "Validation",
      "Reliability Engineering",
      "Workflow Automation",
    ],
    boundaryNotes: [
      "Scoped strictly to approved engineering themes; omits internal client details, proprietary identifiers, credentials, and screening exercises.",
    ],
  },
];
