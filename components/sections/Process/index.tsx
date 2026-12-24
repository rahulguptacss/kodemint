"use client";

import { Lightbulb, MessageSquareMore, Monitor, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import type { ProcessSectionData } from "../../types";

function StepIcon({ icon }: { icon: string }) {
  const cls = "w-10 h-10 text-[#003FD9] stroke-[1.5]";
  switch (icon.toLowerCase()) {
    case "plan":
      return <Lightbulb className={cls} />;
    case "develop":
      return <Monitor className={cls} />;
    case "deliver":
      return <Rocket className={cls} />;
    case "discover":
    default:
      return <MessageSquareMore className={cls} />;
  }
}

export default function Process({ data }: { data: ProcessSectionData }) {
  return (
    <section className="py-16 sm:py-24 bg-white overflow-hidden">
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
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1b36]">
            {data.title}{" "}
            <span className="text-[#003FD9]">{data.title_highlight}</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {data.subtitle}
          </p>
        </motion.div>

        {/* Steps with Curved Dashed Connectors */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Desktop Curved Dashed SVG Connectors */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 90"
            fill="none"
            className="hidden lg:block pointer-events-none absolute top-7 left-[12%] w-[76%] h-20 z-0"
            preserveAspectRatio="none"
          >
            <path
              d="M 40 45 Q 165 5 290 45"
              stroke="#003FD9"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              d="M 370 45 Q 495 85 620 45"
              stroke="#003FD9"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              d="M 700 45 Q 825 5 950 45"
              stroke="#003FD9"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
          </svg>

          {data.steps.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className="relative w-28 h-28 rounded-full border-4 border-blue-100/80 bg-gradient-to-b from-blue-50/70 to-white shadow-sm group-hover:shadow-md transition-shadow flex items-center justify-center mb-5">
                <StepIcon icon={step.icon} />
                <span className="absolute top-0 right-1 w-8 h-8 rounded-full bg-[#0039D8] text-white text-xs font-bold flex items-center justify-center shadow-md">
                  {step.step}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-[#0b1b36]">
                {step.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-[235px]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
