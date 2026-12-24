"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { HeroSectionData } from "../../types";

export default function Hero({ data }: { data: HeroSectionData }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slides = data.slides;
  const slide = slides[index] ?? slides[0];

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  useEffect(() => {
    if (slides.length <= 1 || paused) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [slides.length, paused]);

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative bg-[#07162d] text-white overflow-hidden min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex items-center"
    >
      {/* Background Image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.image}
          initial={{ opacity: 0.35, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.35 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt={slide.title_line1}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061834]/90 via-[#061834]/55 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Top-Left Subtle Wireframe Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-16 w-64 h-64 rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 -left-8 w-44 h-44 rounded-full border border-white/10"
      />

      {/* Top-Right Dot Matrix */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute top-3 right-[18%] w-24 h-10 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.85) 1.5px, transparent 1.5px)",
          backgroundSize: "10px 10px",
        }}
      />

      {/* Top-Right Inverted Blue Triangle */}
      <div
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute top-0 right-0 w-40 md:w-52 h-36 md:h-48 bg-[#007bff]/85"
        style={{ clipPath: "polygon(0 0, 100% 0, 58% 100%)" }}
      />

      {/* Bottom-Right Upright Blue Triangle */}
      <div
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute bottom-0 right-12 md:right-24 w-44 md:w-56 h-36 md:h-44 bg-[#007bff]/75"
        style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 sm:py-20 flex items-center justify-between gap-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-3 text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-slate-200 mb-3">
              <span className="w-8 h-[1.5px] bg-white/80" />
              <span>{slide.eyebrow}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold uppercase leading-[1.06] tracking-tight">
              {slide.title_line1}
              <br />
              <span className="text-[#007bff]">{slide.title_highlight}</span>{" "}
              {slide.title_end}
            </h1>

            <p className="mt-4 text-sm sm:text-base text-slate-200 max-w-lg leading-relaxed">
              {slide.description}
            </p>

            <div className="mt-7">
              <Link
                href={slide.button_link}
                className="inline-flex items-center gap-2 rounded-full bg-[#0066ff] hover:bg-[#0052cc] text-white px-6 py-3 text-sm font-semibold shadow-lg shadow-[#0066ff]/30 transition-all group"
              >
                <span>{slide.button_text}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Right Slider Controls */}
        {slides.length > 1 && (
          <div className="hidden sm:flex flex-col gap-3 shrink-0 z-20">
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="w-10 h-10 rounded-full border border-white/60 bg-white/5 hover:bg-[#0066ff] hover:border-[#0066ff] flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-full border border-white/60 bg-white/5 hover:bg-[#0066ff] hover:border-[#0066ff] flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
