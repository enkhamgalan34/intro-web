import { useLocale, useTranslations } from "next-intl";
import { services } from "@/content/services";
import { MotionWrap } from "@/components/shared/MotionWrap";

export function Services() {
  const t = useTranslations("services");
  const locale = useLocale();

  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-24">
      <MotionWrap>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t("title")}</h2>
        <p className="mt-3 text-slate-400">{t("subtitle")}</p>
      </MotionWrap>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <MotionWrap key={s.titleEn} delay={i * 0.08}>
            <div className="h-full rounded-2xl border border-white/5 bg-surface p-6 transition hover:-translate-y-1 hover:border-accent/40">
              <h3 className="font-semibold text-slate-100">
                {locale === "mn" ? s.titleMn : s.titleEn}
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                {locale === "mn" ? s.descMn : s.descEn}
              </p>
            </div>
          </MotionWrap>
        ))}
      </div>
    </section>
  );
}
