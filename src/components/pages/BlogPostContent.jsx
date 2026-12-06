"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { toast } from "react-toastify";
import { Calendar, Clock, Share2 } from "lucide-react";
import SectionWrapper from "@/components/common/SectionWrapper";
import AdSense from "@/components/common/AdSense";
import { Button } from "@/components/ui/button";
import { BackButton } from "@/components/common/BackButton";
import { ClickableImage } from "@/components/common/ImageLightbox";
import { portfolioData } from "@/data/common/portfolio";

export default function BlogPostContent({ blog }) {
  const router = useRouter();

  const handleShare = async () => {
    const shareData = {
      title: blog.title,
      text: blog.summary,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("Link copied to clipboard!");
      }
    } catch (err) {
      console.error("Error sharing:", err);
    }
  };

  if (!blog) {
    return (
      <div className="py-40 text-center">
        <h1 className="text-2xl font-bold mb-4">Blog Post Not Found</h1>
        <Button onClick={() => router.push("/blog")}>Back to Blog</Button>
      </div>
    );
  }

  return (
    <SectionWrapper className="pt-4 pb-16 sm:py-10">
      <div className="w-full">
        <BackButton />

        <header className="mb-8 sm:mb-12 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 mb-4 sm:mb-6">
            <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-primary/10 text-primary text-[10px] sm:text-xs font-bold uppercase tracking-wider">
              {blog.category}
            </span>
            <div className="flex items-center gap-1.5 sm:gap-2 text-muted-foreground text-xs sm:text-sm">
              <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              {blog.date}
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 text-muted-foreground text-xs sm:text-sm border-l border-primary/10 pl-2.5 sm:pl-4">
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              5 min read
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black mb-5 sm:mb-8 leading-tight tracking-tight text-foreground">
            {blog.title}
          </h1>

          <div className="aspect-[16/9] sm:aspect-[21/9] bg-primary/5 rounded-2xl sm:rounded-3xl overflow-hidden mb-6 sm:mb-8 border border-primary/10 relative group">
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
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                </ClickableImage>
             ) : (
                <div className="w-full h-full bg-gradient-to-br from-primary/20 via-primary/5 to-transparent flex items-center justify-center text-primary/10 text-3xl sm:text-6xl font-black uppercase">
                    {blog.category}
                </div>
             )}
          </div>
        </header>

        {/* AdSense In-Article */}
        {/* <AdSense slot="1111111111" format="horizontal" /> */}

        <div className="prose prose-sm sm:prose-base md:prose-lg dark:prose-invert max-w-none text-muted-foreground leading-relaxed space-y-4 sm:space-y-6">
          <p className="text-base sm:text-lg md:text-xl font-medium text-foreground leading-relaxed italic border-l-4 border-primary pl-4 sm:pl-6">
            {blog.summary}
          </p>
          
          <div className="pt-2 sm:pt-4 whitespace-pre-wrap text-sm sm:text-base md:text-lg">
              {blog.content}
          </div>
        </div>

        <footer className="mt-12 sm:mt-20 pt-6 sm:pt-10 border-t border-primary/10 max-w-4xl">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-3 sm:gap-4">
               <ClickableImage
                  src={portfolioData.profileImage || "/profile.jpg"}
                  alt={portfolioData.name}
                  title={portfolioData.name}
                  description="Frontend Developer (React.js & Next.js)"
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-primary/20 bg-muted"
                >
                  <Image 
                    src={portfolioData.profileImage || "/profile.jpg"} 
                    alt={portfolioData.name} 
                    width={48} 
                    height={48} 
                    className="object-cover w-full h-full"
                  />
               </ClickableImage>
               <div>
                   <p className="font-bold text-sm sm:text-base">{portfolioData.name}</p>
                   <p className="text-[11px] sm:text-xs text-muted-foreground">Frontend Developer (React.js &amp; Next.js)</p>
               </div>
            </div>

            <Button 
              variant="outline" 
              className="rounded-full gap-2 text-xs sm:text-sm h-9 sm:h-10 px-4 sm:px-5 hover:bg-primary hover:text-primary-foreground transition-all active:scale-95 cursor-pointer"
              onClick={handleShare}
            >
                <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                Share Article
            </Button>
          </div>

          {/* <div className="mt-16">
              <AdSense slot="3333333333" />
          </div> */}
        </footer>
      </div>
    </SectionWrapper>
  );
}
