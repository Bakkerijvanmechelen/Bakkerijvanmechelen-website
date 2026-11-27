import type { NextConfig } from "next";

// Zolang ALLOW_INDEXING niet op "true" staat, houden we de site uit zoekmachines.
// Bij de livegang zet je die variabele in Vercel op true en deploy je opnieuw.
const indexable = process.env.ALLOW_INDEXING === "true";

const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, nosnippet" }];

const nextConfig: NextConfig = {
  async headers() {
    return [
      // De tijdelijke Vercel-adressen blijven altijd onzichtbaar voor zoekmachines, ook na de livegang.
      { source: "/:path*", has: [{ type: "host", value: "(?<sub>.+)\\.vercel\\.app" }], headers: noindex },
      ...(indexable ? [] : [{ source: "/:path*", headers: noindex }]),
    ];
  },
  async redirects() {
    // "/" en "/index" zijn dezelfde pagina; zoekmachines mogen alleen "/" zien.
    return [
      { source: "/index", destination: "/", permanent: true },
      // Oude adressen van de vroegere Wix-sites (pagina's van één scherm): naar het juiste deel van de homepage.
      { source: "/home", destination: "/", permanent: true },
      { source: "/over-ons", destination: "/", permanent: true },
      { source: "/contact", destination: "/#winkels", permanent: true },
      { source: "/openingsuren", destination: "/#winkels", permanent: true },
    ];
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "jsxdsigtwanxykbmvdhc.supabase.co", pathname: "/storage/v1/object/public/**" }],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
