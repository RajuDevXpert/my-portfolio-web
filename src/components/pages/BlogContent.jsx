import SectionWrapper from "@/components/common/SectionWrapper";
import { blogs } from "@/data/blogs";
import BlogCard from "@/components/common/BlogCard";
import { BackButton } from "@/components/common/BackButton";

export default function BlogContent() {
  return (
    <SectionWrapper id="blog" className="pt-6 pb-16 sm:py-10">
      <BackButton />
      <header className="text-center mb-10 sm:mb-16 px-2 sm:px-4">
        <div className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 mb-3 sm:mb-4 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-semibold tracking-wide uppercase">
          Insights & Guides
        </div>
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 sm:mb-6 tracking-tight">
          Learn & <span className="text-primary italic">Grow</span> With Me
        </h1>
        <p className="text-sm sm:text-base md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Sharing my knowledge on web development, modern technologies, and personal professional growth.
        </p>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8 mt-8 sm:mt-12 w-full">
        {blogs.map((blog, index) => (
          <BlogCard key={blog.id} blog={blog} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
}
