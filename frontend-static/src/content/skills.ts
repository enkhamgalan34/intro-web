/** Grouped technical skills (from CV). */
export interface SkillGroup {
  titleEn: string;
  titleMn: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    titleEn: "Frontend",
    titleMn: "Frontend",
    items: ["React.js", "Next.js", "JavaScript / TypeScript", "HTML / CSS", "Material UI"],
  },
  {
    titleEn: "Backend",
    titleMn: "Backend",
    items: ["Java", "Spring Boot", "MyBatis", "RESTful APIs", "JSP / Thymeleaf"],
  },
  {
    titleEn: "Database",
    titleMn: "Өгөгдлийн сан",
    items: ["MySQL", "MariaDB", "MSSQL", "PostgreSQL"],
  },
  {
    titleEn: "DevOps & Cloud",
    titleMn: "DevOps & Cloud",
    items: ["Docker", "AWS", "Linux / Ubuntu", "Apache", "Jenkins", "GitLab CI/CD"],
  },
  {
    titleEn: "Tools & Workflow",
    titleMn: "Хэрэгсэл & Workflow",
    items: ["Git", "GitHub", "GitLab", "ClickUp", "AI tools (ChatGPT, Claude, Copilot)", "Agile"],
  },
  {
    titleEn: "IT & Systems",
    titleMn: "IT & Систем",
    items: [
      "PC setup & imaging",
      "Windows & MS Office",
      "LAN / network cabling",
      "Port forwarding",
      "Router / firewall config",
      "IT support",
    ],
  },
];
