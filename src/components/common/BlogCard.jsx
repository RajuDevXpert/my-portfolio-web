import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import Image from "next/image";
import { ClickableImage } from "@/components/common/ImageLightbox";

export default function BlogCard({ blog, index }) {
  return (
    <div className="group relative bg-background border border-primary/10 rounded-2xl sm:rounded-3xl overflow-hidden hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-xl">
      {/* Blog Image */}
      <div className="relative aspect-[16/9] bg-primary/5 overflow-hidden">
        {blog.image ? (
          <ClickableImage
            src={blog.image}
            alt={blog.title}
            title={blog.title}
            description={`${blog.category} • ${blog.date}`}
            showHint
            className="w-full h-full"
          >
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              priority={index < 3}
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </ClickableImage>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/5 group-hover:scale-105 transition-transform duration-500 flex items-center justify-center text-primary/20 text-2xl sm:text-4xl font-bold">
            {blog.category}
          </div>
        )}
      </div>

      <div className="p-4 sm:p-6">
        <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
          <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-primary/10 text-primary text-[11px] sm:text-xs font-medium">
            {blog.category}
          </span>
          <div className="flex items-center gap-1 text-muted-foreground text-[11px] sm:text-xs">
            <Calendar className="w-3 h-3" />
            {blog.date}
          </div>
        </div>

        <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 group-hover:text-primary transition-colors line-clamp-2">
          {blog.title}
        </h3>

        <p className="text-muted-foreground text-xs sm:text-sm mb-4 sm:mb-6 line-clamp-3 leading-relaxed">
          {blog.summary}
        </p>

        <Link
          href={`/blog/${blog.slug}`}
          className="inline-flex items-center gap-1.5 sm:gap-2 text-primary font-semibold text-xs sm:text-sm group/btn"
        >
          Read Full Article
          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
