"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import type { TestimonialsSectionData } from "../../types";

export default function Testimonials({
  data,
  variant = "slider",
}: {
  data: TestimonialsSectionData;
  variant?: "slider" | "grid";
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [direction, setDirection] = useState(1);

  const reduceMotion = useReducedMotion();

  const items = variant === "grid" ? data.items : data.items.slice(0, 4);
  const item = items[active] ?? items[0];

  if (variant === "grid") {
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {items.map((t, idx) => (
              <motion.article
                key={t.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -5 }}
                className="group relative bg-white rounded-2xl p-7 border border-slate-200/80 hover:border-[#0066ff]/40 hover:bg-gradient-to-br hover:from-white hover:to-[#f0f6ff] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#eef4ff] text-[#0066ff] group-hover:bg-[#0066ff] group-hover:text-white group-hover:scale-105 flex items-center justify-center mb-5 transition-all duration-300">
                    <svg
                      className="w-5 h-5 fill-current"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t.quote}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex items-center gap-1 text-[#0066ff] pb-4 mb-4 border-b border-slate-100">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  <div className="flex items-center gap-3.5">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-12 h-12 rounded-xl object-cover object-top shrink-0 border border-slate-100"
                    />
                    <div>
                      <h4 className="font-bold text-[#0b1b36] group-hover:text-[#0066ff] text-sm transition-colors">
                        {t.name}
                      </h4>
                      <p className="text-xs text-slate-500">{t.role}</p>
                    </div>
                  </div>
                </div>

                {/* Subtle bottom-right corner accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 -right-5 w-16 h-16 rounded-tl-3xl bg-[#eef4ff] group-hover:bg-[#0066ff]/20 transition-colors duration-300"
                />
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const prev = () => {
    if (items.length <= 1) return;

    setDirection(-1);
    setActive((i) => (i - 1 + items.length) % items.length);
  };

  const next = () => {
    if (items.length <= 1) return;

    setDirection(1);
    setActive((i) => (i + 1) % items.length);
  };

  useEffect(() => {
    if (
      items.length <= 1 ||
      paused ||
      focused ||
      reduceMotion
    )
      return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setActive((i) => (i + 1) % items.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [items.length, paused, focused, reduceMotion]);

  if (!item) return null;

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
      className="relative isolate overflow-hidden bg-[#FCFCFD] py-12 sm:py-16 lg:py-[65px]"
    >
      {/* ================= BACKGROUND SHAPES ================= */}

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[34px]">

        {/* ================= SECTION HEADER ================= */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto mb-9 max-w-[900px] text-center lg:mb-[36px]"
        >
          {/* Eyebrow */}
          <div className="mb-4 inline-flex items-center justify-center gap-4 sm:gap-8">
            <span className="h-[3px] w-8 rounded-full bg-[#0050EE] sm:h-[4px] sm:w-[60px]" />

            <span className="text-sm font-bold uppercase tracking-[0.025em] text-[#111827] sm:text-xl lg:text-[25px]">
              {data.eyebrow}
            </span>

            <span className="h-[3px] w-8 rounded-full bg-[#0050EE] sm:h-[4px] sm:w-[60px]" />
          </div>

          {/* Heading */}
          <h2 className="text-[32px] font-extrabold leading-[1.15] tracking-[-0.035em] text-[#111827] sm:text-[44px] lg:text-[58px]">
            {data.title}{" "}
            <span className="text-[#0050EE]">
              {data.title_highlight}
            </span>
          </h2>

          {/* Subtitle */}
          <p className="mx-auto mt-4 max-w-[760px] text-base font-normal leading-[1.5] text-[#4B5563] sm:text-xl lg:text-[24px] lg:leading-[1.4]">
            {data.subtitle}
          </p>
        </motion.div>

        {/* ================= TESTIMONIAL SLIDER ================= */}

        <div className="relative mx-auto flex items-center justify-center md:px-[70px] lg:px-[80px]">

          {/* Previous Button */}
          {items.length > 1 && (
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="absolute left-0 top-1/2 z-30 hidden h-[52px] w-[52px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-100 bg-white text-[#111827] shadow-[0_3px_15px_rgba(0,0,0,0.08)] transition-all duration-300 hover:bg-[#0050EE] hover:text-white md:flex lg:h-[56px] lg:w-[56px]"
            >
              <ChevronLeft className="h-7 w-7 stroke-[2.5]" />
            </button>
          )}

          {/* Main Testimonial Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative z-10 w-full max-w-[1120px] overflow-hidden rounded-[24px] border border-[#EEF0F5] bg-white shadow-[0_8px_35px_rgba(15,40,100,0.09)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{
                  opacity: 0,
                  x: reduceMotion ? 0 : direction * 25,
                }}
                animate={{ opacity: 1, x: 0 }}
                exit={{
                  opacity: 0,
                  x: reduceMotion ? 0 : direction * -25,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid min-h-[305px] grid-cols-1 items-center px-6 py-6 sm:px-8 md:grid-cols-[30%_minmax(0,1fr)] md:px-0 md:py-5"
              >

                {/* ================= CLIENT PROFILE ================= */}

                <div className="relative flex flex-col items-center justify-center px-4 pb-6 text-center md:px-6 md:pb-0">

                  {/* Vertical Divider */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-3 right-0 top-5 hidden w-px bg-gradient-to-b from-transparent via-[#E2E5EB] to-transparent md:block"
                  />

                  {/* Client Image */}
                  <div className="relative mb-3 h-[135px] w-[140px] sm:h-[155px] sm:w-[162px] lg:h-[164px] lg:w-[172px]">

                    {/* Blue Circular Accent */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-[95%] rounded-full bg-[#0050EE]"
                    />

                    <div className="absolute inset-y-0 left-[7px] right-0 overflow-hidden rounded-full bg-[#E5E7EB]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                  </div>

                  {/* Client Name */}
                  <h4 className="text-xl font-extrabold leading-tight tracking-[-0.025em] text-[#111827] lg:text-[24px]">
                    {item.name}
                  </h4>

                  {/* Designation */}
                  <p className="mt-1 text-sm font-normal text-[#374151] lg:text-[17px]">
                    {item.role}
                  </p>

                  {/* Star Rating */}
                  <div className="mt-3 flex items-center justify-center gap-[6px] text-[#F4A62A]">
                    {Array.from({
                      length: Math.max(
                        0,
                        Math.min(5, Math.floor(item.rating))
                      ),
                    }).map((_, idx) => (
                      <Star
                        key={idx}
                        aria-hidden="true"
                        className="h-5 w-5 fill-current stroke-[1.2] lg:h-[25px] lg:w-[25px]"
                      />
                    ))}
                  </div>
                </div>

                {/* ================= CLIENT QUOTE ================= */}

                <div className="flex h-full flex-col justify-center border-t border-slate-100 pt-6 text-center md:border-0 md:px-9 md:py-5 md:text-left lg:px-[46px]">

                  {/* Large Blue Quote Icon */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 64 52"
                    fill="currentColor"
                    className="mx-auto mb-5 h-[42px] w-[52px] shrink-0 text-[#0050EE] md:mx-0 lg:h-[48px] lg:w-[60px]"
                  >
                    <path d="M26 0C9 6 0 18 0 33C0 44 6 52 16 52C26 52 32 45 32 36C32 26 25 20 16 20C18 14 23 9 30 5L26 0Z" />

                    <path d="M58 0C41 6 32 18 32 33C32 44 38 52 48 52C58 52 64 45 64 36C64 26 57 20 48 20C50 14 55 9 62 5L58 0Z" />
                  </svg>

                  {/* Testimonial Text */}
                  <blockquote className="text-[17px] font-normal leading-[1.6] tracking-[-0.015em] text-[#111827] sm:text-xl lg:text-[24px] lg:leading-[1.45]">
                    {item.quote}
                  </blockquote>
                </div>

              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Next Button */}
          {items.length > 1 && (
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="absolute right-0 top-1/2 z-30 hidden h-[52px] w-[52px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-100 bg-white text-[#111827] shadow-[0_3px_15px_rgba(0,0,0,0.08)] transition-all duration-300 hover:bg-[#0050EE] hover:text-white md:flex lg:h-[56px] lg:w-[56px]"
            >
              <ChevronRight className="h-7 w-7 stroke-[2.5]" />
            </button>
          )}
        </div>

        {/* ================= PAGINATION DOTS ================= */}

        {items.length > 1 && (
          <div className="mt-6 flex items-center justify-center gap-2 sm:mt-[30px]">

            {/* Mobile Previous */}
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="mr-3 flex h-9 w-9 items-center justify-center rounded-full border border-slate-100 bg-white text-[#111827] shadow-sm transition-colors hover:bg-[#0050EE] hover:text-white md:hidden"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Round Pagination Dots */}
            {items.map((testimonial, idx) => (
              <button
                key={`${testimonial.name}-${idx}`}
                type="button"
                onClick={() => {
                  setDirection(idx > active ? 1 : -1);
                  setActive(idx);
                }}
                aria-label={`Show testimonial ${idx + 1}`}
                aria-current={active === idx ? "true" : undefined}
                className="flex h-8 w-8 cursor-pointer items-center justify-center"
              >
                <span
                  className={`block h-[15px] w-[15px] rounded-full transition-colors duration-300 ${active === idx
                      ? "bg-[#0050EE]"
                      : "bg-[#D9DDE3] hover:bg-[#91B5FF]"
                    }`}
                />
              </button>
            ))}

            {/* Mobile Next */}
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="ml-3 flex h-9 w-9 items-center justify-center rounded-full border border-slate-100 bg-white text-[#111827] shadow-sm transition-colors hover:bg-[#0050EE] hover:text-white md:hidden"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

          </div>
        )}
      </div>
    </section>
  );
}