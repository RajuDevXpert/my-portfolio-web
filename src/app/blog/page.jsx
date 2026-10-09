import dynamic from "next/dynamic";
import { PageLoader } from "@/components/common/Loader";

const BlogContent = dynamic(() => import("@/components/pages/BlogContent"), {
  loading: () => <PageLoader />,
});

export const metadata = {
  title: "Tech Blog | Web Development Insights & Tutorials",
  description: "Read the latest articles on React.js, Next.js, Tailwind CSS, and modern web development practices by Raju Kumar Pal.",
  keywords: ["Web Development Blog", "Next.js Tutorials", "React snippets", "Frontend Engineering", "Coding Guides"],
};

export default function BlogPage() {
  return <BlogContent />;
}
