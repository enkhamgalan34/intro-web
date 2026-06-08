import { useLocale, useTranslations } from "next-intl";
import { projects } from "@/content/projects";
import { MotionWrap } from "@/components/shared/MotionWrap";

export function Projects() {
  const t = useTranslations("projects");
  const locale = useLocale();

  return (
    <section id="projects" className="border-t border-white/5 bg-surface/30">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <MotionWrap>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t("title")}</h2>
          <p className="mt-3 text-slate-400">{t("subtitle")}</p>
        </MotionWrap>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <MotionWrap key={p.slug} delay={i * 0.06}>
              <article className="group flex h-full flex-col rounded-2xl border border-white/5 bg-surface p-6 transition hover:-translate-y-1 hover:border-accent/40">
                <span className="mb-3 w-fit rounded-full bg-accent/10 px-3 py-1 text-xs text-accent">
                  {p.domain}
                </span>
                <h3 className="text-lg font-semibold text-slate-100">
                  {locale === "mn" && p.titleMn ? p.titleMn : p.titleEn}
                </h3>
                <p className="mt-2 flex-1 text-sm text-slate-400">
                  {locale === "mn" && p.summaryMn ? p.summaryMn : p.summaryEn}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded bg-white/5 px-2 py-0.5 text-xs text-slate-400">
                      {s}
                    </span>
                  ))}
                </div>
                {p.url && (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 text-sm font-medium text-accent opacity-0 transition group-hover:opacity-100"
                  >
                    {t("visit")} →
                  </a>
                )}
              </article>
            </MotionWrap>
          ))}
        </div>
      </div>
    </section>
  );
}
