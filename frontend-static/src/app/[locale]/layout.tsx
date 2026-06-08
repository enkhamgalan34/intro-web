import type { ReactNode } from "react";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale, getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Header } from "@/components/shared/Header";
import "../globals.css";

export const metadata: Metadata = {
  title: "Enkh-Amgalan Enkhtaivan — Full-Stack Developer",
  description:
    "Fullstack Developer with 7 years' experience. Next.js / React + Spring Boot, RESTful APIs, MySQL/MSSQL, Docker, AWS & Linux. Korean-client and enterprise projects.",
};

// Pre-render /en and /mn at build time (required for static export).
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) notFound();

  // Enable static rendering for this locale.
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          <main>{children}</main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
