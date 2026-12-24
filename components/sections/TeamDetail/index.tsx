"use client";

import { useEffect, useRef, useState } from "react";
import {
  Award,
  CheckCircle2,
  Lightbulb,
  Settings,
  Target,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import type { TeamMember } from "../../types";

function StatCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const isDecimal = match ? match[1].includes(".") : false;
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || target <= 0) return;
    const duration = 1200;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
      setCount(isDecimal ? Number(current.toFixed(1)) : Math.round(current));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, target, isDecimal]);

  return (
    <span ref={ref}>
      {match ? `${count}${suffix}` : value}
    </span>
  );
}

function StatIcon({ icon }: { icon: string }) {
  const cls = "w-9 h-9 text-[#0b1b36] stroke-[1.4] shrink-0";
  switch (icon.toLowerCase()) {
    case "users":
      return <Users className={cls} />;
    case "trophy":
      return <Trophy className={cls} />;
    case "trending":
      return <TrendingUp className={cls} />;
    case "award":
    default:
      return <Award className={cls} />;
  }
}

const expertiseIcons = [Target, Lightbulb, Users, Settings];

export default function TeamDetail({ member }: { member: TeamMember }) {
  const firstName = member.name.split(" ")[0];
  const stats = member.stats ?? [];
  const aboutParagraphs = member.about_paragraphs ?? [member.bio];
  const expertise = member.expertise ?? [];
  const responsibilities = member.responsibilities ?? [];

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Eyebrow */}
        <div className="text-center">
          <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#0b1b36]">
            <span className="w-6 h-[2px] bg-[#0066ff]" />
            <span>TEAM DETAIL</span>
            <span className="w-6 h-[2px] bg-[#0066ff]" />
          </div>
        </div>

        {/* Top Profile Block */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          {/* Portrait with Blue Corner Accents */}
          <div className="md:col-span-5 relative p-3">
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 w-24 h-24 rounded-2xl bg-[#0052cc] z-0"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-0 right-0 w-24 h-24 rounded-2xl bg-[#0052cc] z-0"
            />
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-lg border-4 border-white bg-white">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-72 sm:h-80 object-cover object-top"
              />
            </div>
          </div>

          {/* Info */}
          <div className="md:col-span-7">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1b36]">
              {member.name}
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-600 mt-1">
              {member.role}
            </p>
            <div className="w-12 h-[2.5px] bg-[#0066ff] my-4 rounded-full" />
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {member.bio}
            </p>
          </div>
        </motion.div>

        {/* 4-Column Stats Bar */}
        {stats.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="bg-[#f4f7fc] rounded-2xl p-6 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-slate-200 border border-slate-100"
          >
            {stats.map((st) => (
              <div
                key={st.label}
                className="flex items-center gap-4 lg:px-6 first:lg:pl-2"
              >
                <StatIcon icon={st.icon} />
                <div>
                  <div className="text-2xl font-extrabold text-[#0b1b36] leading-none">
                    <StatCounter value={st.value} />
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    {st.label}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* About FirstName */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-3">
            <h3 className="text-2xl font-bold text-[#0b1b36]">
              About {firstName}
            </h3>
            <span className="w-10 h-[2.5px] bg-[#0066ff] rounded-full" />
          </div>
          <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {aboutParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </motion.div>

        {/* Key Expertise */}
        {expertise.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="space-y-5"
          >
            <div className="flex items-center gap-4">
              <h3 className="text-2xl font-bold text-[#0b1b36] shrink-0">
                Key Expertise
              </h3>
              <span className="flex-1 h-[2px] bg-gradient-to-r from-[#0066ff] via-[#0066ff]/30 to-transparent rounded-full" />
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {expertise.map((item, idx) => {
                const Icon = expertiseIcons[idx % expertiseIcons.length];
                return (
                  <div
                    key={item}
                    className="bg-[#f4f7fc] rounded-2xl p-6 text-center hover:shadow-md transition-shadow"
                  >
                    <Icon className="w-9 h-9 mx-auto text-[#0b1b36] stroke-[1.4] mb-3" />
                    <p className="text-sm font-medium text-[#0b1b36] leading-snug">
                      {item}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Core Responsibilities */}
        {responsibilities.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3">
              <h3 className="text-2xl font-bold text-[#0b1b36]">
                Core Responsibilities
              </h3>
              <span className="w-10 h-[2.5px] bg-[#0066ff] rounded-full" />
            </div>
            <ul className="space-y-3">
              {responsibilities.map((resp) => (
                <li
                  key={resp}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#0066ff] shrink-0 mt-0.5" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </section>
  );
}
