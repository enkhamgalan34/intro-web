import { useLocale, useTranslations } from "next-intl";
import { apiFetch } from "@/lib/api";
import type { ServiceItem } from "@/lib/types";
import { MotionWrap } from "@/components/shared/MotionWrap";

/** Static fallback shown if the backend has no services yet. */
const FALLBACK: ServiceItem[] = [
  { seq: 1, sortOrder: 1, titleEn: "Full-Stack Web Apps", titleMn: "Бүрэн циклийн веб апп", descEn: "Next.js / React frontends with Spring Boot / Node backends.", descMn: "Next.js / React + Spring Boot / Node." },
  { seq: 2, sortOrder: 2, titleEn: "REST API Design", titleMn: "REST API дизайн", descEn: "Clean, documented, versioned APIs and integrations.", descMn: "Цэвэр, баримтжуулсан API ба интеграци." },
  { seq: 3, sortOrder: 3, titleEn: "Database Design", titleMn: "Өгөгдлийн сангийн дизайн", descEn: "Schema design & query optimization for MySQL / PostgreSQL.", descMn: "MySQL / PostgreSQL схем ба оновчлол." },
  { seq: 4, sortOrder: 4, titleEn: "DevOps & Cloud", titleMn: "DevOps & Cloud", descEn: "Docker, Linux, CI/CD with Jenkins & GitLab.", descMn: "Docker, Linux, Jenkins & GitLab CI/CD." },
];

async function getServices(): Promise<ServiceItem[]> {
  try {
    const data = await apiFetch<ServiceItem[]>("/service/list", { cache: "no-store" });
    return data.length ? data : FALLBACK;
  } catch {
    return FALLBACK; // backend not running yet → graceful fallback
  }
}

export async function Services() {
  const t = useTranslations("services");
  const locale = useLocale();
  const services = await getServices();

  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-24">
      <MotionWrap>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t("title")}</h2>
        <p className="mt-3 text-slate-400">{t("subtitle")}</p>
      </MotionWrap>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <MotionWrap key={s.seq} delay={i * 0.08}>
            <div className="h-full rounded-2xl border border-white/5 bg-surface p-6 transition hover:-translate-y-1 hover:border-accent/40">
              <h3 className="font-semibold text-slate-100">
                {locale === "mn" && s.titleMn ? s.titleMn : s.titleEn}
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                {locale === "mn" && s.descMn ? s.descMn : s.descEn}
              </p>
            </div>
          </MotionWrap>
        ))}
      </div>
    </section>
  );
}
