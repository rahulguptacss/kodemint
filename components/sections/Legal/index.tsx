"use client";

import { motion } from "framer-motion";
import type { LegalSectionData } from "../../types";

export default function Legal({ data }: { data: LegalSectionData }) {
  const words = data.title.split(" ");
  const lastWord = words.length > 1 ? words.pop() : "";
  const firstPart = words.join(" ");

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#0b1b36] mb-3">
            <span className="w-6 h-[2px] bg-[#0066ff]" />
            <span>{data.title.toUpperCase()}</span>
            <span className="w-6 h-[2px] bg-[#0066ff]" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0b1b36]">
            {firstPart}{" "}
            {lastWord && <span className="text-[#0066ff]">{lastWord}</span>}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            We are committed to protecting your privacy and ensuring the
            security of your personal information.
          </p>
        </motion.div>

        {/* Divided Policy Sections */}
        <div className="divide-y divide-slate-200">
          {data.sections.map((sec, idx) => (
            <motion.div
              key={sec.heading}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="py-6 first:pt-0 last:pb-0 space-y-2.5"
            >
              <div className="flex items-center gap-3">
                <h2 className="text-lg sm:text-xl font-bold text-[#0b1b36]">
                  {sec.heading}
                </h2>
                <span className="w-8 h-[2.5px] bg-[#0066ff] rounded-full shrink-0" />
              </div>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {sec.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
