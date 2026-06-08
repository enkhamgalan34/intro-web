import type { ReactNode } from "react";

/**
 * Pass-through root layout. The real <html>/<body> live in [locale]/layout.tsx
 * so the lang attribute can be locale-specific. This file exists only so the
 * root "/" redirect page (app/page.tsx) has a layout.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
