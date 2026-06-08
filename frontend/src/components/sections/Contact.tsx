"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { apiFetch, ApiError } from "@/lib/api";
import { MotionWrap } from "@/components/shared/MotionWrap";

type Status = "idle" | "sending" | "ok" | "error";

export function Contact() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const [status, setStatus] = useState<Status>("idle");
  const [errMsg, setErrMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const fd = new FormData(e.currentTarget);
    try {
      await apiFetch<void>("/contact", {
        method: "POST",
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          company: fd.get("company"),
          budget: fd.get("budget"),
          message: fd.get("message"),
          locale,
        }),
      });
      setStatus("ok");
      e.currentTarget.reset();
    } catch (err) {
      setErrMsg(err instanceof ApiError ? err.message : t("error"));
      setStatus("error");
    }
  }

  const field = "w-full rounded-lg border border-white/10 bg-surface px-4 py-3 text-slate-100 outline-none focus:border-accent";

  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-24">
      <MotionWrap>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t("title")}</h2>
        <p className="mt-3 text-slate-400">{t("subtitle")}</p>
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
            disabled={status === "sending"}
            className="rounded-lg bg-accent px-6 py-3 font-medium text-bg transition hover:bg-accent/90 disabled:opacity-50"
          >
            {t("send")}
          </button>

          {status === "ok" && <p className="text-accent">{t("success")}</p>}
          {status === "error" && <p className="text-red-400">{errMsg}</p>}
        </form>
      </MotionWrap>
    </section>
  );
}
