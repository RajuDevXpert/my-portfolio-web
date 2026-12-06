// import { blogs } from "@/data/blogs";

export default function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://my-portfolio-web-lake-kappa.vercel.app";

  // Base routes
  const routes = ["", "/projects", "/more-info" /*, "/blog", "/privacy-policy", "/terms" */].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: route === "" ? 1 : 0.8,
    })
  );

  // Blog posts (commented out while /blog is disabled)
  // const blogRoutes = blogs.map((blog) => ({
  //   url: `${baseUrl}/blog/${blog.slug}`,
  //   lastModified: new Date(),
  //   changeFrequency: "weekly",
  //   priority: 0.6,
  // }));

  return [...routes];
}
