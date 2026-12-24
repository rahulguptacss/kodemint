"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import type { CtaBannerData } from "../../types";

export default function CtaBanner({ data }: { data: CtaBannerData }) {
  return (
    <section className="relative bg-[#041d56] text-white overflow-hidden py-16 sm:py-24">
      {/* Right-aligned Background Image */}
      <img
        src={data.image}
        alt={data.title_line1}
        className="absolute inset-0 w-full h-full object-cover object-right"
      />

      {/* Deep Royal Blue Gradient Sweep */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#03194d] via-[#062a7a]/95 sm:via-[#062a7a]/85 to-transparent"
      />

      {/* Subtle Curved Blue Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute -left-24 -top-24 w-[62%] h-[140%] rounded-r-full bg-gradient-to-br from-[#041e5c]/90 via-[#0a3fa8]/40 to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="max-w-xl"
        >
          <div className="inline-flex items-center gap-3 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-slate-200 mb-3">
            <span className="w-7 h-[1.5px] bg-white/85" />
            <span>{data.eyebrow}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight">
            {data.title_line1}
            <br />
            <span className="text-[#60a5fa]">{data.title_highlight}</span>{" "}
            {data.title_end}
          </h2>

          <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed max-w-lg">
            {data.description}
          </p>

          <div className="mt-8">
            <Link
              href={data.button_link}
              className="inline-flex items-center gap-2.5 rounded-full bg-white hover:bg-blue-50 text-[#061d4d] px-7 py-3.5 text-sm font-semibold shadow-lg transition-all group"
            >
              <span>{data.button_text}</span>
              <ArrowRight className="w-4 h-4 text-[#061d4d] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
