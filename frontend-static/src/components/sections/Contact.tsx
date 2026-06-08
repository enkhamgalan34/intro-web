"use client";

import { useTranslations } from "next-intl";
import { Mail, Phone } from "lucide-react";
import { MotionWrap } from "@/components/shared/MotionWrap";
import { profile } from "@/content/profile";

export function Contact() {
  const t = useTranslations("contact");

  // Static site (no backend): compose the form into a pre-filled email draft
  // addressed to the site owner. The visitor's email app opens to send it.
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => (fd.get(k)?.toString().trim() || "-");

    const subject = `Project inquiry — ${get("name")}`;
    const body = [
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Company: ${get("company")}`,
      `Budget: ${get("budget")}`,
      "",
      "Message:",
      get("message"),
    ].join("\n");

    window.location.href =
      `mailto:${profile.email}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
  }

  const field =
    "w-full rounded-lg border border-white/10 bg-surface px-4 py-3 text-slate-100 outline-none focus:border-accent";

  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-24">
      <MotionWrap>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t("title")}</h2>
        <p className="mt-3 text-slate-400">{t("subtitle")}</p>

        <div className="mt-6 flex flex-wrap gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-accent/50"
          >
            <Mail className="h-4 w-4 text-accent" /> {profile.email}
          </a>
          <a
            href={`tel:${profile.phoneRaw}`}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-accent/50"
          >
            <Phone className="h-4 w-4 text-accent" /> {profile.phone}
          </a>
        </div>
      </MotionWrap>

      <MotionWrap delay={0.1}>
        <form onSubmit={onSubmit} className="mt-10 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <input name="name" required placeholder={t("name")} className={field} />
            <input name="email" type="email" required placeholder={t("email")} className={field} />
            <input name="company" placeholder={t("company")} className={field} />
            <input name="budget" placeholder={t("budget")} className={field} />
          </div>
          <textarea name="message" required rows={5} placeholder={t("message")} className={field} />
          <button
            type="submit"
            className="rounded-lg bg-accent px-6 py-3 font-medium text-bg transition hover:bg-accent/90"
          >
            {t("send")}
          </button>
          <p className="text-xs text-slate-500">{t("mailtoHint")}</p>
        </form>
      </MotionWrap>
    </section>
  );
}
