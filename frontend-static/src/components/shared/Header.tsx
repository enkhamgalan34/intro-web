import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header() {
  const t = useTranslations("nav");
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-bg/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold tracking-tight">
          Amgaa<span className="text-accent">.</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          <a href="#about" className="hover:text-accent">{t("about")}</a>
          <a href="#skills" className="hover:text-accent">{t("skills")}</a>
          <a href="#experience" className="hover:text-accent">{t("experience")}</a>
          <a href="#projects" className="hover:text-accent">{t("projects")}</a>
          <a href="#contact" className="hover:text-accent">{t("contact")}</a>
        </nav>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
