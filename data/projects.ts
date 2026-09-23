export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  /** Live demo / case study — omit when the project can't be shown publicly */
  projectUrl?: string;
  /** Source repo — omit when code can't be shared */
  githubUrl?: string;
  /** Optional footnote under the card actions */
  note?: string;
  category: "full-stack" | "cloud" | "ai-ml";
}

export const projectsData: Project[] = [
  {
    id: "portfolio",
    title: "Developer Portfolio",
    description:
      "A premium, responsive portfolio built with Next.js — clean product UI, smooth section navigation, and a calm craft-focused interface.",
    image: "/projects/portfolio.png",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    projectUrl: "https://kartikeyajoshi.vercel.app/",
    githubUrl: "https://github.com/kartikeyajoshi/personal-portfolio-website",
    category: "full-stack",
  },
  {
    id: "dsbackup",
    title: "DSBackup",
    description:
      "Full-stack multi-tenant cloud backup SaaS for dealers and admins — folder snapshots, SQL dumps, JWT/RBAC, WebSockets fleet ops, React admin portal, and isolated AWS S3 archival.",
    image: "/projects/dsbackup.png",
    tags: ["FastAPI", "React", "MySQL", "AWS", "WebSockets"],
    note: "Freelance project for Data Soft — live demo and source are private.",
    category: "cloud",
  },
  {
    id: "erpchat",
    title: "ERPChat",
    description:
      "SaaS analytics assistant for ERP data — plain-English questions become safe SQL and pandas insights via a governed multi-agent pipeline.",
    image: "/projects/erpchat.png",
    tags: ["FastAPI", "PostgreSQL", "LangGraph", "SQLGlot", "Product AI"],
    projectUrl: "https://erpchat.vercel.app",
    githubUrl: "https://github.com/kartikeyajoshi/erpchat",
    category: "ai-ml",
  },
];
