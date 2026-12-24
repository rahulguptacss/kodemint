"use client";

import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Cloud,
  Code2,
  Shield,
  Smartphone,
} from "lucide-react";
import { motion } from "framer-motion";
import type { ServicesSectionData } from "../../types";

function ServiceIcon({ icon }: { icon: string }) {
  switch (icon.toLowerCase()) {
    case "shield":
      return <Shield className="w-7 h-7 text-white stroke-[1.8]" />;
    case "ux":
      return (
        <span className="inline-flex items-center justify-center rounded-md border-2 border-white px-1.5 py-0.5 text-[11px] font-extrabold tracking-tight text-white">
          UX
        </span>
      );
    case "cloud":
      return <Cloud className="w-7 h-7 text-white stroke-[1.8]" />;
    case "mobile":
      return <Smartphone className="w-7 h-7 text-white stroke-[1.8]" />;
    case "consulting":
      return <Briefcase className="w-7 h-7 text-white stroke-[1.8]" />;
    case "code":
    default:
      return <Code2 className="w-7 h-7 text-white stroke-[1.8]" />;
  }
}

export default function Services({
  data,
  limit = 3,
}: {
  data: ServicesSectionData;
  limit?: number;
}) {
  const items = limit ? data.items.slice(0, limit) : data.items;
  return (
    <section className="py-16 sm:py-24 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#0b1b36] mb-3">
            <span className="w-6 h-[2px] bg-[#003FD9]" />
            <span>{data.eyebrow}</span>
            <span className="w-6 h-[2px] bg-[#003FD9]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1b36] leading-tight">
            {data.title}{" "}
            <span className="text-[#003FD9]">{data.title_highlight}</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-9">
          {items.map((item, idx) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="relative bg-white rounded-2xl px-7 pb-8 pt-14 text-center shadow-sm hover:shadow-xl border border-slate-200/80 transition-all duration-300 flex flex-col justify-between mt-8"
            >
              {/* Floating Diamond Icon */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-2xl bg-[#0039D8] rotate-45 flex items-center justify-center shadow-lg shadow-[#0039D8]/30">
                <div className="-rotate-45 flex items-center justify-center">
                  <ServiceIcon icon={item.icon} />
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#0b1b36]">
                  {item.title}
                </h3>

                {/* Short Blue Divider */}
                <div className="w-10 h-[2.5px] bg-[#003FD9] mx-auto my-3.5 rounded-full" />

                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-7">
                <Link
                  href={`/services/${item.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0039D8] hover:bg-[#002bb5] text-white px-6 py-2.5 text-xs sm:text-sm font-semibold shadow-sm transition-all group"
                >
                  <span>{item.button_text}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
