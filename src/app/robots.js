export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/private/",
    },
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-three-rosy-31.vercel.app"}/sitemap.xml`,
  };
}
