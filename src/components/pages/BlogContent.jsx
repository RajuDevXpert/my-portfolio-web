"use client";

import SectionWrapper from "@/components/common/SectionWrapper";
import { blogs } from "@/data/blogs";
import BlogCard from "@/components/common/BlogCard";
import AdSense from "@/components/common/AdSense";
import { motion } from "framer-motion";
import { BackButton } from "@/components/common/BackButton";

export default function BlogContent() {
  return (
    <SectionWrapper id="blog" className="pt-4 pb-24 md:py-10 py-10">
      <BackButton />
      <header className="text-center mb-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block px-4 py-1.5 mb-4 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold tracking-wide uppercase"
        >
          Insights & Guides
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-7xl font-black mb-6 tracking-tight"
        >
          Learn & <span className="text-primary italic">Grow</span> With Me
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          Sharing my knowledge on web development, modern technologies, and personal professional growth.
        </motion.p>
      </header>

      {/* AdSense Top */}
      {/* <AdSense slot="1234567890" /> */}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 w-full">
        {blogs.map((blog, index) => (
          <BlogCard key={blog.id} blog={blog} index={index} />
        ))}
      </div>

      {/* AdSense Bottom */}
      {/* <div className="mt-16 w-full">
          <AdSense slot="0987654321" />
      </div> */}
    </SectionWrapper>
  );
}
