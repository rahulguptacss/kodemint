"use client";

import { Award, TrendingUp, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import type { AwardsSectionData } from "../../types";

function AwardIcon({ icon }: { icon: string }) {
  const cls = "w-11 h-11 text-[#0b1b36] stroke-[1.4] shrink-0";
  switch (icon.toLowerCase()) {
    case "award":
      return <Award className={cls} />;
    case "trending":
      return <TrendingUp className={cls} />;
    case "trophy":
    default:
      return <Trophy className={cls} />;
  }
}

export default function Awards({ data }: { data: AwardsSectionData }) {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#0b1b36] mb-3">
            <span className="w-6 h-[2px] bg-[#0066ff]" />
            <span>{data.eyebrow}</span>
            <span className="w-6 h-[2px] bg-[#0066ff]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1b36]">
            {data.title}{" "}
            <span className="text-[#0066ff]">{data.title_highlight}</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            {data.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {data.items.map((item, idx) => (
            <motion.article
              key={`${item.title}-${idx}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -5 }}
              className="group bg-[#f4f7fc] rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="h-72 overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex items-stretch gap-5">
                <div className="flex items-center justify-center px-1">
                  <AwardIcon icon={item.icon} />
                </div>
                <div className="w-px self-stretch bg-slate-300/80 shrink-0" />
                <div>
                  <h3 className="text-lg font-bold text-[#0b1b36]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                  <span className="mt-3.5 inline-block rounded-md bg-[#0a3055] text-white text-xs font-bold px-5 py-1.5">
                    {item.year}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
