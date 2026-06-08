import { redirect } from "next/navigation";
import { routing } from "@/i18n/routing";

/**
 * Root "/" has no locale → redirect to the default. Works in `next dev` and,
 * with output: 'export', emits an out/index.html that redirects to /en.
 */
export default function RootPage() {
  redirect(`/${routing.defaultLocale}`);
}
