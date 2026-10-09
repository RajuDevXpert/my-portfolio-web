"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function BlogCard({ blog, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative bg-background border border-primary/10 rounded-3xl overflow-hidden hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-xl"
    >
      {/* Blog Image */}
      <div className="relative aspect-[16/9] bg-primary/5 overflow-hidden">
        {blog.image ? (
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            unoptimized
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/5 group-hover:scale-110 transition-transform duration-500 flex items-center justify-center text-primary/20 text-4xl font-bold">
            {blog.category}
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
            {blog.category}
          </span>
          <div className="flex items-center gap-1 text-muted-foreground text-xs">
            <Calendar className="w-3 h-3" />
            {blog.date}
          </div>
        </div>

        <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
          {blog.title}
        </h3>
        
        <p className="text-muted-foreground text-sm mb-6 line-clamp-3 leading-relaxed">
          {blog.summary}
        </p>

        <Link 
          href={`/blog/${blog.slug}`}
          className="inline-flex items-center gap-2 text-primary font-semibold text-sm group/btn"
        >
          Read Full Article
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
