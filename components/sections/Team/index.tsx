"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { TeamSectionData } from "../../types";

export default function Team({ data }: { data: TeamSectionData }) {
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {data.members.map((member, idx) => (
            <motion.div
              key={member.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <Link
                href={`/team/${member.slug}`}
                className="group block bg-[#f4f7fc] rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="relative bg-white overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-56 object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Bottom-right curved blue swoosh with white ring */}
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-[#0052cc] ring-4 ring-white"
                  />
                </div>
                <div className="px-4 py-5">
                  <h3 className="text-base font-bold text-[#0b1b36] group-hover:text-[#0066ff] transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">{member.role}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
