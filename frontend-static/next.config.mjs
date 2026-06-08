import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// On GitHub Pages project sites the app is served from /<repo>.
// The deploy workflow sets NEXT_PUBLIC_BASE_PATH=/<repo> at build time.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // fully static export (no server) for GitHub Pages
  images: { unoptimized: true }, // next/image can't optimize on a static host
  basePath: basePath || undefined,
  trailingSlash: true, // emit /en/index.html so Pages serves directories cleanly
  reactStrictMode: true,
};

export default withNextIntl(nextConfig);
