"use client";

import { Award, Lightbulb, ShieldCheck, Users } from "lucide-react";
import { motion } from "framer-motion";
import type { WhyChooseUsSectionData } from "../../types";

function ItemIcon({ icon }: { icon: string }) {
  const cls = "w-6 h-6 text-[#0b1b36] stroke-[1.6]";
  switch (icon.toLowerCase()) {
    case "lightbulb":
      return <Lightbulb className={cls} />;
    case "users":
      return <Users className={cls} />;
    case "shield":
      return <ShieldCheck className={cls} />;
    case "award":
    default:
      return <Award className={cls} />;
  }
}

export default function WhyChooseUs({
  data,
}: {
  data: WhyChooseUsSectionData;
}) {
  return (
    <section className="py-16 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        {/* Left Image with Navy Offset Frame */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative pl-4 sm:pl-6 py-4"
        >
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-3/4 rounded-3xl bg-[#06246e] z-0"
          />
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-xl border-4 border-white">
            <img
              src={data.image}
              alt={data.eyebrow}
              className="w-full h-80 sm:h-[430px] object-cover"
            />
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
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

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.items.map((item) => (
              <div key={item.title} className="flex items-start gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#f4f7fc] border border-slate-200/80 flex items-center justify-center shrink-0">
                  <ItemIcon icon={item.icon} />
                </div>
                <div>
                  <h3 className="font-bold text-[#0b1b36] text-sm sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
