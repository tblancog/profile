export interface SkillGroup {
  title: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Top skills",
    items: ["Prisma ORM", "Zustand", "TanStack Query"],
  },
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "PHP", "SQL", "HTML", "CSS"],
  },
  {
    title: "Frameworks",
    items: [
      "React",
      "Next.js",
      "Node.js",
      "Fastify",
      "NestJS",
      "Express",
      "Vue",
      "Angular",
      "Laravel",
      "React Native",
      "Expo",
    ],
  },
  {
    title: "Databases",
    items: [
      "PostgreSQL",
      "MySQL",
      "MS SQL Server",
      "Prisma",
      "Sequelize",
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "AWS (Bedrock, Lambda, S3)",
      "Azure DevOps",
      "GCP",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
    ],
  },
  {
    title: "AI & Agentic Tools",
    items: [
      "Claude",
      "Claude Code",
      "Cursor",
      "ChatGPT",
      "OpenAI",
      "AWS Bedrock",
      "RAG Systems",
    ],
  },
];
