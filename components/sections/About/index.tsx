"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Laptop,
  Layers,
  ShieldCheck,
  CodeXml,
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import type { AboutSectionData } from "../../types";

function ExperienceCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || target <= 0) return;
    const duration = 1200;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {match ? `${count}${suffix}` : value}
    </span>
  );
}

function FeatureIcon({ icon }: { icon: string }) {
  const className =
    "w-9 h-9 sm:w-11 sm:h-11 text-[#0047E5] stroke-[1.6]";

  switch (icon.toLowerCase()) {
    case "shield":
      return <ShieldCheck className={className} />;

    case "layers":
      return <Layers className={className} />;

    case "code":
      return (
        <div className="relative">
          <Laptop className={className} />
          <CodeXml className="absolute top-[7px] left-1/2 -translate-x-1/2 w-4 h-4 text-[#0047E5]" />
        </div>
      );

    default:
      return <Laptop className={className} />;
  }
}

export default function About({
  data,
  hideButton = false,
}: {
  data: AboutSectionData;
  hideButton?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20">

      {/* Top Right Decorative Shape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-40 w-44 bg-[#EFF7FF] lg:h-52 lg:w-52"
        style={{
          clipPath: "polygon(20% 0, 100% 0, 100% 100%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-24 w-24 bg-[#E2EEFF]"
        style={{
          clipPath: "polygon(0 0, 100% 0, 100% 100%)",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-[46%_minmax(0,1fr)] lg:gap-14 lg:px-12">

        {/* ================= LEFT IMAGE COLLAGE ================= */}

        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[620px]"
        >
          <div className="relative aspect-[1/1.04] w-full">

            {/* Top Blue Shape */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute left-[67%] top-[9%] z-0 h-[15%] w-[24%] bg-[#0050F5]"
              style={{
                clipPath:
                  "polygon(22% 0, 100% 0, 78% 100%, 0 100%)",
              }}
            />

            {/* Bottom Blue Shape */}
            <div
              aria-hidden="true"
              className="absolute left-[8%] top-[62%] z-0 h-[11%] w-[17%] bg-[#0039D8]"
              style={{
                clipPath:
                  "polygon(25% 0, 100% 0, 75% 100%, 0 100%)",
              }}
            />

            {/* Secondary Image */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="absolute left-0 top-0 z-10 h-[64%] w-[77%] drop-shadow-[0_5px_10px_rgba(0,0,0,0.08)]"
            >
              {/* White Angled Border */}
              <div
                className="relative h-full w-full bg-white p-[7px]"
                style={{
                  clipPath:
                    "polygon(0 0, 100% 0, 76% 100%, 0 100%)",
                }}
              >
                <div
                  className="h-full w-full overflow-hidden"
                  style={{
                    clipPath:
                      "polygon(0 0, 100% 0, 76% 100%, 0 100%)",
                  }}
                >
                  <img
                    src={data.image_secondary}
                    alt={data.eyebrow}
                    className="h-full w-full object-cover object-[65%_center]"
                  />
                </div>
              </div>
            </motion.div>

            {/* Main Overlapping Image */}
            <motion.div
              initial={{ opacity: 0, x: 25, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute bottom-0 right-0 z-20 h-[79%] w-[82%] drop-shadow-[0_6px_12px_rgba(0,0,0,0.10)]"
            >
              {/* Outer White Shape */}
              <div
                className="relative h-full w-full bg-white p-[7px]"
                style={{
                  clipPath:
                    "polygon(14% 0, 100% 0, 100% 100%, 15% 100%, 12% 70%, 0 70%)",
                }}
              >
                {/* Inner Image Shape */}
                <div
                  className="h-full w-full overflow-hidden"
                  style={{
                    clipPath:
                      "polygon(14% 0, 100% 0, 100% 100%, 15% 100%, 12% 70%, 0 70%)",
                  }}
                >
                  <img
                    src={data.image_main}
                    alt={data.title_highlight}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </motion.div>

            {/* Experience Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute bottom-[2%] left-0 z-30 w-[27%] border-l-2 border-[#0047E5] bg-white py-1 pl-3 sm:pl-4"
            >
              <span className="block text-[clamp(32px,4.5vw,64px)] font-extrabold leading-none tracking-tight text-[#003FD9]">
                <ExperienceCounter value={data.experience_number} />
              </span>

              <span className="mt-2 block max-w-[125px] text-xs font-semibold leading-snug text-[#111827] sm:text-base lg:text-lg">
                {data.experience_label}
              </span>
            </motion.div>

          </div>
        </motion.div>

        {/* ================= RIGHT CONTENT ================= */}

        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >

          {/* Section Eyebrow */}
          <div className="mb-5 inline-flex items-center gap-3.5">
            <span className="h-[2px] w-8 bg-[#0047E5]" />

            <span className="text-sm font-bold uppercase tracking-[0.12em] text-[#101827] sm:text-lg">
              {data.eyebrow}
            </span>

            <span className="h-[2px] w-8 bg-[#0047E5]" />
          </div>

          {/* Main Heading */}
          <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.035em] text-[#111827] sm:text-[38px] lg:text-[clamp(32px,3.2vw,48px)]">

            <span className="block">
              {data.title}
            </span>

            <span className="text-[#0047E5]">
              {data.title_highlight}
            </span>{" "}

            <span>
              {data.title_end}
            </span>

          </h2>

          {/* Description */}
          <p className="mt-5 max-w-[650px] text-base leading-[1.65] text-[#484848] sm:text-lg lg:text-[19px]">
            {data.description}
          </p>

          {/* Features */}
          <div className="mt-4 max-w-[490px]">

            {data.features.map((feat, idx) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.12,
                }}
                className="group flex items-center gap-5 border-b border-[#DEDEDE] py-3 sm:gap-8"
              >
                <div className="flex w-12 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-110 sm:w-14">
                  <FeatureIcon icon={feat.icon} />
                </div>

                <span className="text-base font-semibold leading-snug text-[#111827] sm:text-lg lg:text-[19px]">
                  {feat.title}
                </span>
              </motion.div>
            ))}

          </div>

          {/* Learn More Button */}
          {!hideButton && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8"
            >
              <Link
                href={data.button_link}
                className="group relative inline-flex min-h-[58px] items-center justify-center gap-5 overflow-hidden rounded-full bg-[#003EDB] px-10 text-base font-semibold text-white transition-colors duration-300 hover:bg-[#002DA8] sm:text-lg"
              >
                <span className="relative z-10">
                  {data.button_text}
                </span>

                <ArrowRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />

                {/* Button Shine */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 -left-full w-1/2 skew-x-[-25deg] bg-white/20 transition-all duration-700 group-hover:left-[150%]"
                />
              </Link>
            </motion.div>
          )}

        </motion.div>
      </div>
    </section>
  );
}