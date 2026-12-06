export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/private/",
    },
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL || "https://my-portfolio-web-lake-kappa.vercel.app"}/sitemap.xml`,
  };
}
