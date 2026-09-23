import { Briefcase, GraduationCap, LucideIcon } from "lucide-react";

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  date: string;
  location: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
}

export const experienceData: ExperienceItem[] = [
  {
    id: "excollo",
    role: "Full Stack Development & AI Intern",
    company: "Excollo Inc.",
    date: "June 2026 – Aug 2026",
    location: "Jaipur, India",
    description:
      "Built full-stack features for business workflow automation. Also contributed to ERPChat and RAG enhancements so retail teams could query ERP data in plain English.",
    tags: ["Full-Stack", "FastAPI", "SQL", "RAG", "Product"],
    icon: Briefcase,
  },
  {
    id: "softworld",
    role: "Software Development Intern",
    company: "Softworld India Pvt. Ltd.",
    date: "May 2024 – Jul 2024",
    location: "Jaipur, India",
    description:
      "Contributed to SwilERP within a 15-member agile team. Migrated image storage from Base64 in the database to Azure Blob Storage, reducing storage overhead and improving image loading performance by 30%.",
    tags: ["ASP.NET", "Azure Blob", "ERP", "Agile"],
    icon: Briefcase,
  },
  {
    id: "manipal",
    role: "B.Tech in Computer Science (AI & ML)",
    company: "Manipal University Jaipur",
    date: "Aug 2023 – May 2027",
    location: "Jaipur, India",
    description:
      "Core CS foundation with an AI & ML specialization — applied daily to full-stack SaaS, cloud systems, databases, and software engineering practice.",
    tags: ["Software Engineering", "Cloud Computing", "DBMS", "AI & ML"],
    icon: GraduationCap,
  },
];
