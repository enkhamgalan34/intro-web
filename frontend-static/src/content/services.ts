/** Static services content (no backend). */
export interface ServiceItem {
  titleEn: string;
  titleMn: string;
  descEn: string;
  descMn: string;
}

export const services: ServiceItem[] = [
  {
    titleEn: "Full-Stack Web Apps",
    titleMn: "Бүрэн циклийн веб апп",
    descEn: "Next.js / React frontends with Spring Boot / Node backends.",
    descMn: "Next.js / React + Spring Boot / Node backend.",
  },
  {
    titleEn: "REST API Design",
    titleMn: "REST API дизайн",
    descEn: "Clean, documented, versioned APIs and integrations.",
    descMn: "Цэвэр, баримтжуулсан, хувилбаржсан API ба интеграци.",
  },
  {
    titleEn: "Database Design",
    titleMn: "Өгөгдлийн сангийн дизайн",
    descEn: "Schema design and query optimization for MySQL / PostgreSQL.",
    descMn: "MySQL / PostgreSQL схем зохиомж ба query оновчлол.",
  },
  {
    titleEn: "DevOps & Cloud",
    titleMn: "DevOps & Cloud",
    descEn: "Docker, Linux, and CI/CD with Jenkins & GitLab.",
    descMn: "Docker, Linux, Jenkins & GitLab CI/CD.",
  },
  {
    titleEn: "IT & Infrastructure Support",
    titleMn: "IT & Дэд бүтцийн дэмжлэг",
    descEn: "PC setup, office software, LAN networking, port forwarding and IT support.",
    descMn: "Компьютер тохируулах, оффисын программ, LAN сүлжээ, порт форвардинг, IT дэмжлэг.",
  },
];

