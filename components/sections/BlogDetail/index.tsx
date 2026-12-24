"use client";

import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Headphones,
  Layers,
  Tag,
  Target,
  TrendingUp,
  User,
} from "lucide-react";
import { motion } from "framer-motion";
import type { BlogPost } from "../../types";

export default function BlogDetail({
  post,
  recentPosts,
}: {
  post: BlogPost;
  recentPosts: BlogPost[];
}) {
  const highlights = post.highlights ?? [];
  const getHighlightIcon = (icon: string) => {
    switch (icon.toLowerCase()) {
      case "trending":
        return TrendingUp;
      case "layers":
        return Layers;
      case "target":
      default:
        return Target;
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Main Article */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-8 space-y-6"
        >
          <div>
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0b1b36] mb-3">
              <span className="w-6 h-[2px] bg-[#0066ff]" />
              <span>BLOG DETAILS</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0b1b36] leading-tight">
              {post.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-5 text-xs sm:text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#0066ff]" />
                {post.month} {post.day}, 2026
              </span>
              <span className="inline-flex items-center gap-1.5">
                <User className="w-4 h-4 text-[#0066ff]" />
                By {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-[#0066ff]" />
                {post.category}
              </span>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-64 sm:h-[380px] object-cover"
            />
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {post.excerpt} {post.content[0]}
          </p>

          {/* Section 1 */}
          <div className="space-y-3 pt-2">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0b1b36] border-l-4 border-[#0066ff] pl-3.5">
              Why This Approach Matters
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {post.content[1] ?? post.content[0]}
            </p>
          </div>

          {/* 3-Column Highlights */}
          <div className="bg-[#f4f7fc] rounded-2xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-2 border border-slate-100 shadow-xs">
            {highlights.map((h, idx) => {
              const Icon = getHighlightIcon(h.icon);
              return (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="group p-4 rounded-xl text-center hover:bg-white hover:shadow-md transition-all duration-300"
                >
                  <div className="w-12 h-12 mx-auto rounded-xl bg-[#eef4ff] text-[#0066ff] group-hover:bg-[#0066ff] group-hover:text-white group-hover:scale-110 flex items-center justify-center mb-3 shadow-xs transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-[#0b1b36] group-hover:text-[#0066ff] text-sm transition-colors">
                    {h.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {h.text}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Section 2 */}
          <div className="space-y-3 pt-2">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0b1b36] border-l-4 border-[#0066ff] pl-3.5">
              Key Elements of Execution
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {post.content[2] ?? post.content[0]}
            </p>
          </div>

          {/* Quote Box */}
          {post.quote && (
            <div className="bg-[#eef4ff] rounded-2xl p-5 sm:p-6 flex items-center gap-4 border border-blue-100">
              <div className="w-12 h-12 rounded-xl bg-white text-[#0066ff] flex items-center justify-center shrink-0 shadow-xs">
                <svg
                  className="w-6 h-6 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <p className="text-sm sm:text-base font-medium italic text-[#0b1b36]">
                &ldquo;{post.quote}&rdquo;
              </p>
            </div>
          )}

          {/* Conclusion */}
          <div className="space-y-3 pt-2">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0b1b36] border-l-4 border-[#0066ff] pl-3.5">
              Conclusion
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {post.content[post.content.length - 1]}
            </p>
          </div>
        </motion.article>

        {/* Right Sticky Sidebar */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          {/* Recent Blogs */}
          <div className="bg-[#f4f7fc] rounded-2xl p-6 border border-slate-100">
            <div className="flex items-center gap-3 mb-5">
              <h3 className="text-lg font-bold text-[#0b1b36]">Recent Blogs</h3>
              <span className="w-8 h-[2.5px] bg-[#0066ff] rounded-full" />
            </div>
            <div className="space-y-4">
              {recentPosts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="flex items-center gap-3.5 group"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-[#0b1b36] group-hover:text-[#0066ff] transition-colors line-clamp-2 leading-snug">
                      {item.title}
                    </h4>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500">
                      <Calendar className="w-3.5 h-3.5 text-[#0066ff]" />
                      {item.month} {item.day}, 2026
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Have Any Questions? Card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#06246e] via-[#083596] to-[#0a46b5] text-white p-7 text-center shadow-lg">
            <div className="w-12 h-12 mx-auto rounded-full bg-white/15 border border-white/25 flex items-center justify-center mb-4">
              <Headphones className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold leading-snug">
              Have Any Questions?
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-blue-100 leading-relaxed">
              Our team is here to help you with your business needs.
            </p>
            <div className="mt-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-blue-50 text-[#06246e] px-6 py-2.5 text-xs sm:text-sm font-semibold shadow transition-colors"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
