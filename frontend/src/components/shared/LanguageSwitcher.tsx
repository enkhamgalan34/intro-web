"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import { cn } from "@/lib/cn";

const LOCALES = [
  { code: "en", label: "EN" },
  { code: "mn", label: "MN" },
] as const;

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="flex items-center gap-1 text-sm">
      {LOCALES.map((l) => (
        <button
          key={l.code}
          onClick={() => router.replace(pathname, { locale: l.code })}
          className={cn(
            "rounded px-2 py-1 transition",
            locale === l.code ? "bg-accent/20 text-accent" : "text-slate-400 hover:text-slate-200"
          )}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
