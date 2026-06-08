/** Core profile facts (from CV). Public-safe fields only. */
export const profile = {
  name: "Enkh-Amgalan Enkhtaivan",
  nameMn: "Энхтайван Энх-Амгалан",
  nickname: "Amgaa",
  titleEn: "Fullstack Developer",
  titleMn: "Fullstack хөгжүүлэгч",

  email: "enkhamgalan34@gmail.com",
  phone: "+976 9060 0189",
  phoneRaw: "+97690600189",
  locationEn: "Sukhbaatar district, Ulaanbaatar, Mongolia",
  locationMn: "Сүхбаатар дүүрэг, Улаанбаатар, Монгол",
  github: "https://github.com/enkhamgalan34",
  yearsExperience: 7,

  languages: [
    { en: "English", mn: "Англи хэл", levelEn: "Upper-Intermediate", levelMn: "Дээд-дунд" },
    { en: "Japanese", mn: "Япон хэл", levelEn: "Intermediate", levelMn: "Дунд" },
    { en: "Korean", mn: "Солонгос хэл", levelEn: "Beginner", levelMn: "Анхан" },
  ],

  bioEn: [
    "Fullstack Developer with 7 years of professional experience building scalable web applications with React.js, Next.js, Spring Boot and MyBatis. I deliver complete end-to-end solutions — responsive UIs, RESTful APIs, and well-designed MySQL / MSSQL databases — and ship them on Docker, AWS and Linux.",
    "I've worked extensively on Korean-client projects, including mass message-sending platforms, medicine-request services and enterprise applications, with real-time data processing, third-party API integration and large-scale service maintenance.",
    "I actively use AI tools (ChatGPT, Claude, GitHub Copilot) to boost productivity across code generation, debugging, automation and documentation — with a strong focus on clean, maintainable, scalable solutions.",
  ],
  bioMn: [
    "React.js, Next.js, Spring Boot, MyBatis ашиглан өргөтгөх боломжтой веб аппликейшн бүтээсэн 7 жилийн туршлагатай Fullstack хөгжүүлэгч. Responsive UI, RESTful API, сайн зохион байгуулсан MySQL / MSSQL өгөгдлийн сан хүртэл бүрэн циклийн шийдэл хүргэж, Docker, AWS, Linux дээр байршуулдаг.",
    "Олон нийтэд зорьсон масс мессеж илгээх платформ, эмийн захиалгын үйлчилгээ, enterprise аппликейшн зэрэг Солонгосын харилцагчийн төслүүд дээр өргөн ажилласан. Бодит цагийн өгөгдөл боловсруулалт, гуравдагч талын API интеграци, том хэмжээний үйлчилгээний засвар үйлчилгээ хийсэн.",
    "ChatGPT, Claude, GitHub Copilot зэрэг AI хэрэгслийг код бичих, дибаг хийх, автоматжуулалт, баримтжуулалтад идэвхтэй ашиглан бүтээмжээ нэмэгдүүлдэг. Цэвэр, засвар үйлчилгээ хийхэд хялбар, өргөтгөх боломжтой шийдэлд анхаардаг.",
  ],
} as const;
