"use client";

import { Layers, Target, Users } from "lucide-react";
import { motion } from "framer-motion";
import type { MissionVisionSectionData } from "../../types";

function PillarIcon({ icon }: { icon: string }) {
  const cls = "w-6 h-6 text-[#0066ff] stroke-[1.7]";
  switch (icon.toLowerCase()) {
    case "layers":
      return <Layers className={cls} />;
    case "users":
      return <Users className={cls} />;
    case "target":
    default:
      return <Target className={cls} />;
  }
}

export default function Vision({ data }: { data: MissionVisionSectionData }) {
  return (
    <section className="py-16 sm:py-20 bg-[#f8fafc] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl overflow-hidden shadow-lg border border-slate-100 order-2 lg:order-1"
        >
          <img
            src={data.image}
            alt={data.eyebrow}
            className="w-full h-72 sm:h-[360px] object-cover"
          />
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="order-1 lg:order-2"
        >
          <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0b1b36] mb-3">
            <span className="w-6 h-[2px] bg-[#0066ff]" />
            <span>{data.eyebrow}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1b36] leading-tight">
            {data.title}{" "}
            <span className="text-[#0066ff]">{data.title_highlight}</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            {data.description}
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-slate-200">
            {data.pillars.map((item) => (
              <div
                key={item.title}
                className="sm:px-4 first:sm:pl-0 last:sm:pr-0 text-center"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-[#eef4ff] flex items-center justify-center mb-3">
                  <PillarIcon icon={item.icon} />
                </div>
                <h3 className="font-bold text-[#0b1b36] text-base">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
