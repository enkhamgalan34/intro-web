/** Static project content (no backend). Edit freely — this drives the Projects grid. */
export interface ProjectItem {
  slug: string;
  featured: boolean;
  titleEn: string;
  titleMn?: string;
  summaryEn: string;
  summaryMn?: string;
  domain: string;
  stack: string[];
  url?: string;
}

export const projects: ProjectItem[] = [
  {
    slug: "maxonomy",
    featured: true,
    titleEn: "Maxonomy",
    summaryEn: "Next.js platform with a management back-office.",
    summaryMn: "Удирдлагын back-office бүхий Next.js платформ.",
    domain: "enterprise",
    stack: ["Next.js", "Spring Boot", "MySQL"],
    url: "https://maxonomy.net",
  },
  {
    slug: "shinhanssolai",
    featured: true,
    titleEn: "Shinhan SSOL AI",
    summaryEn: "Manager portal for a finance-sector client.",
    summaryMn: "Санхүүгийн салбарын харилцагчийн менежер портал.",
    domain: "finance",
    stack: ["React", "Spring Boot", "MySQL"],
    url: "https://shinhanssolai.com",
  },
  {
    slug: "tagoplus",
    featured: true,
    titleEn: "Tagoplus",
    summaryEn: "Service marketplace with admin tooling.",
    summaryMn: "Админ хэрэгсэлтэй үйлчилгээний маркетплейс.",
    domain: "e-commerce",
    stack: ["React", "Spring Boot", "MySQL"],
    url: "https://tagoplus.co.kr",
  },
  {
    slug: "cjlogis",
    featured: false,
    titleEn: "CJ Logis",
    summaryEn: "Logistics operations and back-office.",
    summaryMn: "Логистикийн үйл ажиллагаа ба back-office.",
    domain: "enterprise",
    stack: ["React", "Spring Boot"],
    url: "https://cjlogis-m.radcns.com",
  },
  {
    slug: "ai-art-contests",
    featured: false,
    titleEn: "AI Art Contest Platforms",
    summaryEn: "Multiple contest sites with admin/manager panels.",
    summaryMn: "Админ/менежер панельтай олон тэмцээний сайт.",
    domain: "e-commerce",
    stack: ["Next.js", "Spring Boot", "MySQL"],
    url: "https://www.picassoaicontest.com",
  },
  {
    slug: "pillmakers",
    featured: false,
    titleEn: "Pillmakers",
    summaryEn: "Web application for a healthcare-adjacent product.",
    summaryMn: "Эрүүл мэндийн салбарын бүтээгдэхүүний веб апп.",
    domain: "enterprise",
    stack: ["React", "Spring Boot"],
    url: "https://pillmakers.com",
  },
];
