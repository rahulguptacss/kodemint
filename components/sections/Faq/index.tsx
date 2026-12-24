"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Headphones, Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { FaqSectionData } from "../../types";

export default function Faq({ data }: { data: FaqSectionData }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Photo + Still Have Questions Card */}
          <div className="lg:col-span-4 space-y-5">
            <div className="relative p-2.5">
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 w-20 h-20 rounded-2xl bg-[#0052cc] z-0"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-0 right-0 w-20 h-20 rounded-2xl bg-[#0052cc] z-0"
              />
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-md border-4 border-white bg-white">
                <img
                  src={data.image || "/services/it-consulting.webp"}
                  alt={data.eyebrow}
                  className="w-full h-60 object-cover"
                />
              </div>
            </div>

            <div className="bg-[#f4f7fc] rounded-2xl p-6 border border-slate-100 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-white shadow-xs flex items-center justify-center text-[#0066ff] shrink-0">
                  <Headphones className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-[#0b1b36] text-base leading-snug">
                  {data.cta_title || "Still Have Questions?"}
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {data.cta_text ||
                  "Our team is here to help you with any queries you may have."}
              </p>
              <Link
                href={data.cta_href || "/contact"}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0066ff] hover:bg-[#004ec4] text-white px-5 py-2.5 text-xs font-semibold transition-colors"
              >
                <span>{data.cta_button || "Contact Us"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Smooth Accordion */}
          <div className="lg:col-span-8 space-y-3.5">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
                    isOpen
                      ? "bg-[#f4f7fc] border-blue-100 shadow-sm"
                      : "bg-white border-slate-200/80 hover:border-blue-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-[#0b1b36] text-sm sm:text-base cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#0066ff] text-white"
                          : "bg-[#eef4ff] text-[#0066ff]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.26, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
