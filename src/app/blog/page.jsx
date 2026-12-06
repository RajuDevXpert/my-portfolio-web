import { notFound } from "next/navigation";
// import BlogContent from "@/components/pages/BlogContent";

export const metadata = {
  title: "Tech Blog | Web Development Insights & Tutorials",
  description: "Read the latest articles on React.js, Next.js, Tailwind CSS, and modern web development practices by Raju Kumar Pal.",
  keywords: ["Web Development Blog", "Next.js Tutorials", "React snippets", "Frontend Engineering", "Coding Guides"],
};

export default function BlogPage() {
  notFound();
  // return <BlogContent />;
}
