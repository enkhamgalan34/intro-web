import { useLocale, useTranslations } from "next-intl";
import { profile } from "@/content/profile";
import { MotionWrap } from "@/components/shared/MotionWrap";

export function About() {
  const t = useTranslations("about");
  const locale = useLocale();
  const isMn = locale === "mn";

  const bio = isMn ? profile.bioMn : profile.bioEn;

  const facts = [
    { label: t("experience"), value: `${profile.yearsExperience}+ ${t("years")}` },
    { label: t("role"), value: isMn ? profile.titleMn : profile.titleEn },
    { label: t("location"), value: isMn ? profile.locationMn : profile.locationEn },
  ];

  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 lg:grid-cols-3">
        <MotionWrap className="lg:col-span-2">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t("title")}</h2>
          <div className="mt-6 space-y-4 text-slate-400">
            {bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </MotionWrap>

        <MotionWrap delay={0.1}>
          <div className="rounded-2xl border border-white/5 bg-surface p-6">
            <dl className="space-y-4">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs uppercase tracking-widest text-accent">{f.label}</dt>
                  <dd className="mt-1 text-slate-200">{f.value}</dd>
                </div>
              ))}
              <div>
                <dt className="text-xs uppercase tracking-widest text-accent">{t("languages")}</dt>
                <dd className="mt-2 space-y-1">
                  {profile.languages.map((l) => (
                    <div key={l.en} className="flex justify-between text-sm">
                      <span className="text-slate-200">{isMn ? l.mn : l.en}</span>
                      <span className="text-slate-500">{isMn ? l.levelMn : l.levelEn}</span>
                    </div>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </MotionWrap>
      </div>
    </section>
  );
}
