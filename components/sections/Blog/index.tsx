"use client";

import Link from "next/link";
import { ArrowRight, Tag, User } from "lucide-react";
import { motion } from "framer-motion";
import type { BlogSectionData } from "../../types";

export default function Blog({
  data,
  limit = 3,
}: {
  data: BlogSectionData;
  limit?: number;
}) {
  const items = limit ? data.items.slice(0, limit) : data.items;
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#0b1b36] mb-3">
            <span className="w-6 h-[2px] bg-[#003FD9]" />
            <span>{data.eyebrow}</span>
            <span className="w-6 h-[2px] bg-[#003FD9]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1b36]">
            {data.title}{" "}
            <span className="text-[#003FD9]">{data.title_highlight}</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            {data.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {items.map((post, idx) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200/80 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Date Badge */}
                <div className="absolute bottom-3 left-3 bg-[#0039D8] text-white rounded-xl px-3.5 py-2 text-center leading-tight shadow-md">
                  <span className="block text-base font-extrabold">
                    {post.day}
                  </span>
                  <span className="block text-[11px] font-medium">
                    {post.month}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-slate-600 mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#003FD9]" />
                      By {post.author}
                    </span>
                    <span className="text-slate-300">|</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-[#003FD9]" />
                      {post.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0b1b36] group-hover:text-[#003FD9] transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                </div>

                <div className="mt-5 pt-2">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#003FD9] hover:gap-2.5 transition-all"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
