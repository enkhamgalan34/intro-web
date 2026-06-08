import { useLocale, useTranslations } from "next-intl";
import { skillGroups } from "@/content/skills";
import { MotionWrap } from "@/components/shared/MotionWrap";

export function Skills() {
  const t = useTranslations("skills");
  const isMn = useLocale() === "mn";

  return (
    <section id="skills" className="border-t border-white/5 bg-surface/30">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <MotionWrap>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t("title")}</h2>
          <p className="mt-3 text-slate-400">{t("subtitle")}</p>
        </MotionWrap>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <MotionWrap key={group.titleEn} delay={i * 0.07}>
              <div className="h-full rounded-2xl border border-white/5 bg-surface p-6">
                <h3 className="font-semibold text-accent">{isMn ? group.titleMn : group.titleEn}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg bg-white/5 px-3 py-1 text-sm text-slate-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </MotionWrap>
          ))}
        </div>
      </div>
    </section>
  );
}
