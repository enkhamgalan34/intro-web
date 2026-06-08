/** Work experience timeline (from CV + project history). */
export interface ExperienceItem {
  period: string;
  roleEn: string;
  roleMn: string;
  companyEn: string;
  companyMn: string;
  descEn: string;
  descMn: string;
}

export const experience: ExperienceItem[] = [
  {
    period: "2021 — Present",
    roleEn: "Fullstack Developer",
    roleMn: "Fullstack хөгжүүлэгч",
    companyEn: "IT Wizard LLC",
    companyMn: "IT Wizard LLC",
    descEn:
      "Design, development, deployment and maintenance of enterprise web applications and business systems for Korean clients (the TAGO Plus ecosystem and others). React / Next.js + Spring Boot, with Docker, Linux and AWS deployment. Alongside development I handle in-house IT: setting up new employees' PCs (OS formatting, Office and default software), managing the office LAN (cabling and ports), port forwarding and general IT support.",
    descMn:
      "Солонгосын харилцагчдад (TAGO Plus экосистем болон бусад) зориулсан enterprise веб аппликейшн, бизнес системийн дизайн, хөгжүүлэлт, байршуулалт, засвар үйлчилгээ. React / Next.js + Spring Boot, Docker, Linux, AWS дээр байршуулсан. Хөгжүүлэлтийн зэрэгцээ дотоод IT-г хариуцдаг: шинэ ажилтны компьютер тохируулах (OS форматлах, Office болон үндсэн программууд суулгах), оффисын LAN сүлжээ удирдах (кабель, порт), порт форвардинг болон ерөнхий IT дэмжлэг.",
  },
  {
    period: "2019 — 2021",
    roleEn: "Web Developer",
    roleMn: "Веб хөгжүүлэгч",
    companyEn: "Korean software & outsourcing projects",
    companyMn: "Солонгосын софтвер & аутсорсингийн төслүүд",
    descEn:
      "Built and maintained Java / JSP enterprise and business web applications — server-side rendering, MySQL databases, and large-scale service maintenance.",
    descMn:
      "Java / JSP enterprise болон бизнес веб аппликейшн бүтээж, засвар үйлчилгээ хийсэн — server-side rendering, MySQL өгөгдлийн сан, том хэмжээний үйлчилгээний засвар.",
  },
];
