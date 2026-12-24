"use client";

import {
  Layers,
  Leaf,
  Monitor,
  Settings,
  Target,
  TrendingUp,
  Truck,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";
import type { ProjectsSectionData } from "../../types";

function ProjectIcon({ icon }: { icon: string }) {
  const cls = "w-5 h-5 text-white stroke-[1.8]";
  switch (icon.toLowerCase()) {
    case "layers":
      return <Layers className={cls} />;
    case "target":
      return <Target className={cls} />;
    case "settings":
      return <Settings className={cls} />;
    case "monitor":
      return <Monitor className={cls} />;
    case "users":
      return <Users className={cls} />;
    case "leaf":
      return <Leaf className={cls} />;
    case "truck":
      return <Truck className={cls} />;
    case "trending":
    default:
      return <TrendingUp className={cls} />;
  }
}

export default function Projects({ data }: { data: ProjectsSectionData }) {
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
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -5 }}
              className="group bg-[#f4f7fc] rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="h-52 overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#0066ff] flex items-center justify-center shrink-0 shadow-sm">
                  <ProjectIcon icon={item.icon} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0b1b36] group-hover:text-[#0066ff] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {item.category}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
