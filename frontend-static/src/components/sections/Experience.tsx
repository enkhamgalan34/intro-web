import { useLocale, useTranslations } from "next-intl";
import { experience } from "@/content/experience";
import { MotionWrap } from "@/components/shared/MotionWrap";

export function Experience() {
  const t = useTranslations("experience");
  const isMn = useLocale() === "mn";

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
      <MotionWrap>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t("title")}</h2>
        <p className="mt-3 text-slate-400">{t("subtitle")}</p>
      </MotionWrap>

      <div className="mt-12 space-y-8 border-l border-white/10 pl-6">
        {experience.map((item, i) => (
          <MotionWrap key={item.period} delay={i * 0.08}>
            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-accent ring-4 ring-bg" />
              <p className="text-sm font-medium text-accent">{item.period}</p>
              <h3 className="mt-1 text-lg font-semibold text-slate-100">
                {isMn ? item.roleMn : item.roleEn}
                <span className="text-slate-500"> · {isMn ? item.companyMn : item.companyEn}</span>
              </h3>
              <p className="mt-2 max-w-3xl text-sm text-slate-400">
                {isMn ? item.descMn : item.descEn}
              </p>
            </div>
          </MotionWrap>
        ))}
      </div>
    </section>
  );
}
