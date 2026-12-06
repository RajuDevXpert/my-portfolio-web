import { notFound } from "next/navigation";
import { blogs } from "@/data/blogs";
// import BlogPostContent from "@/components/pages/BlogPostContent";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return {
      title: "Blog Post Not Found",
    };
  }

  return {
    title: blog.title,
    description: blog.summary,
    keywords: [blog.category, ...blog.title.split(" ")],
    openGraph: {
      title: blog.title,
      description: blog.summary,
      type: "article",
      publishedTime: blog.date,
      authors: ["Raju Kumar Pal"],
      images: [
        {
          url: blog.image || "/og-image.png",
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.summary,
      images: [blog.image || "/og-image.png"],
    },
  };
}

export default async function BlogPost(/* { params } */) {
  notFound();
  /*
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) return <BlogPostContent blog={null} />;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blog.title,
    "description": blog.summary,
    "author": {
      "@type": "Person",
      "name": "Raju Kumar Pal"
    },
    "datePublished": blog.date,
    "image": blog.image || "https://rajukumarpal.dev/og-image.png"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogPostContent blog={blog} />
    </>
  );
  */
}
