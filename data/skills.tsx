import * as React from "react";
import { Cloud, Database, GitBranch, Server } from "lucide-react";

export interface Skill {
  name: string;
  icon: React.ReactNode;
}

export const skillsData: Skill[] = [
  {
    name: "Python",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#3776AB]">
        <path d="M12.1 2c-3.2 0-4.8 1.3-4.8 3.9v1.3h4.9v1.1H5.8C3.6 8.3 2 10 2 12.2c0 2.3 1.4 3.8 3.7 3.8h1.1v-2.2c0-2.5 1.8-4.2 4.4-4.2h4.9c1.6 0 2.8-1.3 2.8-2.9v-.8C18.9 3.3 17.2 2 14 2h-1.9Zm-2.7 2.1c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9Z" />
        <path d="M11.9 22c3.2 0 4.8-1.3 4.8-3.9v-1.3h-4.9v-1.1h6.4c2.2 0 3.8-1.7 3.8-3.9 0-2.3-1.4-3.8-3.7-3.8h-1.1v2.2c0 2.5-1.8 4.2-4.4 4.2H7.9c-1.6 0-2.8 1.3-2.8 2.9v.8C5.1 20.7 6.8 22 10 22h1.9Zm2.7-2.1c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9Z" className="fill-[#FFD43B]" />
      </svg>
    ),
  },
  {
    name: "JavaScript",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#F7DF1E]">
        <path d="M1.5 1.5v21h21v-21H1.5zm11.4 16.7c-.4.9-1.2 1.5-2.4 1.5-1.5 0-2.4-.8-2.8-1.7l1.7-1c.3.5.7.8 1.1.8.5 0 .8-.2.8-.7V11h2v7.2zm5.1-.7c-.3.5-.8.8-1.5.8-.7 0-1.1-.3-1.4-.8l1.6-1c.2.2.3.3.6.3.3 0 .4-.1.4-.4v-4.1h1.9v4.2c0 .4-.1.8-.6 1z" />
      </svg>
    ),
  },
  {
    name: "React / Next.js",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 stroke-[#61DAFB] fill-none" strokeWidth="2">
        <ellipse cx="12" cy="12" rx="11" ry="4.2" />
        <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(120 12 12)" />
        <circle cx="12" cy="12" r="2" className="fill-[#61DAFB] stroke-none" />
      </svg>
    ),
  },
  {
    name: "FastAPI",
    icon: <Server className="w-6 h-6 text-[#009688]" strokeWidth={1.8} />,
  },
  {
    name: "PostgreSQL",
    icon: <Database className="w-6 h-6 text-[#336791]" strokeWidth={1.8} />,
  },
  {
    name: "MySQL",
    icon: <Database className="w-6 h-6 text-[#4479A1]" strokeWidth={1.8} />,
  },
  {
    name: "AWS",
    icon: <Cloud className="w-6 h-6 text-[#FF9900]" strokeWidth={1.8} />,
  },
  {
    name: "Applied AI",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current text-accent-green" strokeWidth="1.8">
        <path d="M7 8h10M7 12h6M7 16h8" />
        <rect x="3" y="4" width="18" height="16" rx="3" />
      </svg>
    ),
  },
  {
    name: ".NET / C#",
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#512BD4]">
        <path d="M2 4h9v7H2V4zm0 9h9v7H2v-7zm11-9h9v7h-9V4zm0 9h9v7h-9v-7z" />
      </svg>
    ),
  },
  {
    name: "Git & GitHub",
    icon: <GitBranch className="w-6 h-6 text-[#F05032]" strokeWidth={1.8} />,
  },
];
