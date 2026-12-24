/**
 * Work history, newest first.
 *
 * usTwo (May 2026 – Present) is the only current role.
 * Bixlabs (Apr 2025 – Dec 2025) and TechGenies (Aug 2024 – Dec 2025)
 * overlapped because they were concurrent contracts.
 */

export interface ExperienceRole {
  id: string;
  title: string;
  company: string;
  dates: string;
  location: string;
  current: boolean;
  bullets: string[];
  tags: string[];
  monogram: string;
}

export interface EarlierRole {
  label: string;
  title: string;
  dates: string;
  detail: string;
}

/** How many entries from the top of `roles` render as full cards. Change this to show more or fewer. */
export const featuredRoleCount = 5;

export interface Collaboration {
  id: string;
  company: string;
  title: string;
  dates: string;
}

export const roles: ExperienceRole[] = [
  {
    id: "usTwo",
    title: "Platform Engineer",
    company: "usTwo",
    dates: "May 2026 – Present",
    location: "New York, United States · Remote",
    current: true,
    monogram: "U",
    bullets: [
      "Built the backend for NFL Minigames, a consumer gaming platform shipped in beta to ~5% of the NFL user base, as primary backend engineer.",
      "Took on frontend and DevOps responsibilities as the team got smaller, keeping delivery on track.",
      "Shipped features from Figma to production using agentic tools (Cursor, Claude Code, ChatGPT).",
      "Built a Customer Intelligence Agent (AI pilot) that gathers public news about clients, uses Claude to pick and explain what matters, and sends account teams a weekly Slack digest; piloted with two client accounts, with source links, automated content checks, and mandatory human review.",
      "Tech lead on the New York Life DesignOps platform, owning architecture and technical decisions for an internal product that helps design teams manage requests, briefs, and capacity; defined the front-end stack (React, TypeScript, TanStack Query, Zustand) and the GitHub Actions checks, and designed the back end (NestJS, PostgreSQL, Prisma), including the API contract, sign-in, and testing approach.",
      "Collaborated on the Meetings Knowledge Database, a RAG system that stores meeting transcripts and lets an MCP-connected agent answer what was discussed and approve meeting summaries, serving as shared company memory.",
    ],
    tags: [
      "Node.js",
      "Fastify",
      "PostgreSQL",
      "Next.js",
      "NestJS",
      "Prisma",
      "AWS",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "RAG",
      "MCP",
    ],
  },
  {
    id: "bix-labs",
    title: "Full Stack Engineer",
    company: "Bixlabs",
    dates: "Apr 2025 – Dec 2025",
    location: "Montevideo, Uruguay · Remote",
    current: false,
    monogram: "B",
    bullets: [
      "Built Uoppit!, a merchant deals app for São Paulo, from scratch using Expo and React Native, released on both the App Store and Google Play.",
      "Developed the frontend for JSSI/ANTE, an aircraft maintenance scheduling system with Bryntum scheduler integration, over an MS SQL Server backend on Azure DevOps.",
      "Created ProjectHub, an internal analytics and project management tool with NestJS and Vue, including its CI/CD pipeline.",
    ],
    tags: [
      "React Native",
      "Expo",
      "React",
      "TanStack",
      "NestJS",
      "Vue",
      "MS SQL Server",
      "Azure DevOps",
    ],
  },
  {
    id: "techgenies",
    title: "Senior Software Developer",
    company: "TechGenies",
    dates: "Aug 2024 – Dec 2025",
    location: "Dallas, Texas, United States · Remote",
    current: false,
    monogram: "T",
    bullets: [
      "Modernized Sharpr, an enterprise research analytics platform serving institutional clients.",
      "Engineered full-stack solutions integrating AWS Bedrock for AI-powered search and analysis, while maintaining legacy PHP/AngularJS compatibility.",
      "Optimized database queries and frontend performance, reducing load times and improving user retention.",
      "Led technical debt reduction, systematically migrating a monolithic architecture toward modern React components.",
    ],
    tags: ["React", "AngularJS", "PHP", "PostgreSQL", "AWS Bedrock"],
  },
  {
    id: "soul-refiner",
    title: "Software Engineer",
    company: "Soul Refiner",
    dates: "Apr 2024 – Jul 2024",
    location: "Florida, United States · Remote",
    current: false,
    monogram: "S",
    bullets: [
      "Delivered high-impact features for SoulRefiner, a video streaming platform serving faith-based communities.",
      "Built scalable backend services using Node.js/Express with PostgreSQL, and optimized AWS infrastructure for video delivery at scale.",
      "Engineered React/Next.js frontend components, reducing load times and improving engagement in community features.",
      "Drove feature velocity across a distributed team using agile workflows.",
    ],
    tags: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "React",
      "Next.js",
      "AWS",
    ],
  },
  {
    id: "optic-power",
    title: "Full Stack Engineer",
    company: "Code Power",
    dates: "Oct 2022 – Jan 2024",
    location: "Belgrade, Serbia · Remote",
    current: false,
    monogram: "C",
    bullets: [
      "Built Habiterre, an AgTech farmer platform (React/TypeScript), from scratch, optimizing performance.",
      "Led the final delivery phase of Fambiz, a gamified entrepreneurship simulator (Next.js), coordinating across distributed teams.",
    ],
    tags: [
      "React",
      "TypeScript",
      "Next.js",
      "Node.js",
      "Prisma",
    ],
  },
  {
    id: "southern-code",
    title: "Full Stack Engineer",
    company: "Southern Code",
    dates: "Jan 2022 – Oct 2022",
    location: "United States · Remote",
    current: false,
    monogram: "S",
    bullets: [
      "Collaborated on the Holiday Inn Club Vacations booking platform.",
      "Built components for package discovery, filtering, and checkout flows.",
      "Optimized search performance after finding that naive filtering caused slow queries; added database indexes and app-level caching to reduce database load.",
    ],
    tags: ["Next.js", "React", "Node.js", "Prisma", "AWS"],
  },
  {
    id: "lucky-financial",
    title: "Full Stack Developer",
    company: "Lucky Financial",
    dates: "Mar 2021 – Dec 2021",
    location: "Cairo, Egypt · Remote",
    current: false,
    monogram: "L",
    bullets: [
      "Collaborated on the Lucky Web Platform for location-based discounts, with NestJS microservices, MS SQL Server, and Azure.",
      "Ensured consistency between native apps and the web platform through standardized REST APIs and token-based authentication.",
      "Implemented microservices for discount catalog management, transaction processing, and user management, with versioning and compatibility documentation to avoid breaking changes.",
      "Solved multi-currency payment challenges across Egypt and Morocco with exchange rate logic and duplicate payment detection.",
    ],
    tags: ["React", "Next.js", "NestJS", "MS SQL Server", "Azure"],
  },
  {
    id: "cognizant",
    title: "Development Team Lead",
    company: "Softvision",
    dates: "Mar 2019 – Mar 2021",
    location: "Buenos Aires Province, Argentina · Hybrid",
    current: false,
    monogram: "C",
    bullets: [
      "Led frontend teams and served as Senior Software Engineer on enterprise-scale projects for US clients.",
      "Led frontend developers on a corporate website re-architecture for a large enterprise client (Next.js, React, Node.js, Docker, NGINX, WordPress REST API, AWS); moved slow pages to static generation and client-side hydration.",
      "Led the Skills Matrix SPA from scratch (React, Node.js, Docker, MySQL), establishing component hierarchies, state management, and API conventions.",
      "Contributed to Game of Pods, a gamification platform (Angular 8, PostgreSQL, GCP) with scoring, leaderboards, and user, pod, and guild management.",
    ],
    tags: [
      "Next.js",
      "React",
      "Angular",
      "Node.js",
      "Docker",
      "PostgreSQL",
      "MySQL",
      "AWS",
      "GCP",
    ],
  },
  {
    id: "wimet",
    title: "Lead Developer",
    company: "Wimet",
    dates: "Aug 2018 – Mar 2019",
    location: "Greater Buenos Aires",
    current: false,
    monogram: "W",
    bullets: [
      "Led all development on Wimet, a startup marketplace for booking meeting spaces, and architected the SPA for complex booking flows.",
      "Configured AWS Elastic Beanstalk deployment, RDS backup and failover, and Bitbucket CI/CD pipelines.",
      "Eventually led another developer on the team, delegating frontend work while focusing on backend optimization and cloud operations.",
    ],
    tags: ["Vue.js", "Laravel", "MySQL", "AWS"],
  },
];

export const featuredRoles = roles.slice(0, featuredRoleCount);

export const earlierRoles: EarlierRole[] = [
  {
    label: "Logan",
    title: "Backend Developer",
    dates: "Jan 2018 – Jul 2018",
    detail:
      "Sole developer on Smartlink, a legacy PHP ad-serving system; profiled and optimized slow queries and implemented Redis caching for high traffic with low latency.",
  },
  {
    label: "Cablevisión – Fibertel",
    title: "Backend – Frontend Developer",
    dates: "Jul 2015 – Dec 2017",
    detail:
      "Transformed legacy SOAP web services into REST APIs and built Angular and Vue frontends, including the Corporate Medical Registry.",
  },
  {
    label: "Softclear",
    title: "Project Leader",
    dates: "Apr 2012 – Apr 2015",
    detail:
      "Led Softodonto, a dental management suite, and the re-architecture of Goldfare, a gamified golf social network.",
  },
  {
    label: "FYC",
    title: "Quality Assurance Analyst 2",
    dates: "Jun 2009 – Mar 2012",
    detail:
      "Performed testing and quality certification on TV-SAT Movilnet, a telecom billing system, and Movistar ATC Model, an IVR platform; supported production deployments and rollback procedures.",
  },
  {
    label: "PDVSA",
    title: "Analyst Developer Semi Senior",
    dates: "Sep 2007 – Apr 2009",
    detail:
      "Developed components for energy sector systems, including SIMDEP, Bank of Ideas, ControlP, and TUNA.",
  },
  {
    label: "Telecomsoft",
    title: "Analyst Developer Junior",
    dates: "Apr 2006 – Sep 2007",
    detail:
      "Developed SISDECA, an aircraft fuel dispatcher system for Venezuelan airports (PHP, PostgreSQL).",
  },
];

export const collaborations: Collaboration[] = [
  ...roles.slice(featuredRoleCount).map((role) => ({
    id: role.id,
    company: role.company,
    title: role.title,
    dates: role.dates,
  })),
  ...earlierRoles.map((role) => ({
    id: role.label,
    company: role.label,
    title: role.title,
    dates: role.dates,
  })),
];

export const earlierRange = "2006 – 2018";
