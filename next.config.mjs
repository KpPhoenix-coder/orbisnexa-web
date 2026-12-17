// Only the optional static export needs an external proxy for /api/inquiry/.
const staticExport = process.env.npm_lifecycle_event === "build:static";

export default {
  experimental: {inlineCss: true},
  ...(staticExport ? {output: "export"} : {}),
  ...(!staticExport && {
    async redirects() {
      return [
        {source: "/index.html", destination: "/", statusCode: 301},
        {source: "/:path+/index.html", destination: "/:path+/", statusCode: 301},
        {source: "/blog/page/1/", destination: "/blog/", statusCode: 301},
        {
          source: "/contact/", has: [{type: "query", key: "service", value: "hire-developers"}],
          destination: "/hire-developers/inquiry/", statusCode: 301,
        },
      ];
    },
  }),
  trailingSlash: true,
  images: {unoptimized: true},
  distDir: process.env.NEXT_DIST_DIR || ".next",
  env: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || "https://orbisnest.com",
    NEXT_PUBLIC_CONTACT_EMAIL: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@orbisnest.com",
    NEXT_PUBLIC_SEO_CITY: process.env.NEXT_PUBLIC_SEO_CITY ?? "Ahmedabad",
    NEXT_PUBLIC_SEO_COUNTRIES: process.env.NEXT_PUBLIC_SEO_COUNTRIES ?? "India",
  },
};
