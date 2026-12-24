"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  Handshake,
  Headphones,
  ListChecks,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { ServiceItem } from "../../types";

export default function Enquire({ services }: { services: ServiceItem[] }) {
  const [submitted, setSubmitted] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const highlights = [
    {
      icon: Headphones,
      title: "Quick Response",
      text: "Get a reply within 24 hours.",
    },
    {
      icon: Handshake,
      title: "Expert Assistance",
      text: "Connect with our specialists.",
    },
    {
      icon: ShieldCheck,
      title: "Tailored Solutions",
      text: "As per your specific needs.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#0b1b36] mb-3">
            <span className="w-6 h-[2px] bg-[#0066ff]" />
            <span>ENQUIRE NOW</span>
            <span className="w-6 h-[2px] bg-[#0066ff]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1b36]">
            Request More <span className="text-[#0066ff]">Information</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Tell us your requirements and our team will get in touch with the
            right solution for you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Photo + Blue Highlights Card */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="relative rounded-2xl overflow-hidden shadow-md border-2 border-[#0066ff]/20 flex-1 min-h-[240px]">
              <img
                src="/services/it-consulting.webp"
                alt="Enquire with KODEMINT"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#06246e] via-[#083596] to-[#0a46b5] text-white p-6 space-y-4 shadow-lg">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-white text-[#0066ff] flex items-center justify-center shrink-0 shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base">
                        {item.title}
                      </h4>
                      <p className="text-xs text-blue-100">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Enquiry Form Card */}
          <div className="lg:col-span-7 bg-[#f4f7fc] rounded-2xl p-6 sm:p-8 border border-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <h3 className="text-xl font-bold text-[#0b1b36]">Enquiry Form</h3>
              <span className="w-10 h-[2.5px] bg-[#0066ff] rounded-full" />
            </div>

            {submitted ? (
              <div className="py-16 text-center space-y-2 bg-white rounded-xl p-6">
                <h4 className="text-lg font-bold text-[#0b1b36]">
                  Enquiry Submitted!
                </h4>
                <p className="text-sm text-slate-600">
                  Our specialists will contact you within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <User className="w-4 h-4 text-[#0066ff] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="Your Name *"
                      className="w-full rounded-xl bg-white border border-slate-200 pl-10 pr-4 py-3 text-sm text-[#0b1b36] focus:outline-none focus:border-[#0066ff]"
                    />
                  </div>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#0066ff] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="Your Email *"
                      className="w-full rounded-xl bg-white border border-slate-200 pl-10 pr-4 py-3 text-sm text-[#0b1b36] focus:outline-none focus:border-[#0066ff]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#0066ff] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      inputMode="numeric"
                      required
                      placeholder="Phone Number *"
                      onInput={(e) => {
                        e.currentTarget.value = e.currentTarget.value.replace(
                          /[^0-9]/g,
                          ""
                        );
                      }}
                      className="w-full rounded-xl bg-white border border-slate-200 pl-10 pr-4 py-3 text-sm text-[#0b1b36] focus:outline-none focus:border-[#0066ff]"
                    />
                  </div>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-[#0066ff] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Company Name"
                      className="w-full rounded-xl bg-white border border-slate-200 pl-10 pr-4 py-3 text-sm text-[#0b1b36] focus:outline-none focus:border-[#0066ff]"
                    />
                  </div>
                </div>

                <div className="relative" ref={dropdownRef}>
                  <input
                    type="text"
                    required
                    readOnly
                    value={selectedService}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="sr-only"
                  />
                  <ListChecks className="w-4 h-4 text-[#0066ff] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((o) => !o)}
                    className={`w-full rounded-xl bg-white border pl-10 pr-4 py-3 text-sm text-left flex items-center justify-between transition-colors cursor-pointer ${
                      dropdownOpen
                        ? "border-[#0066ff] ring-2 ring-[#0066ff]/15"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <span
                      className={
                        selectedService ? "text-[#0b1b36]" : "text-slate-500"
                      }
                    >
                      {selectedService || "Service / Requirement *"}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180 text-[#0066ff]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 right-0 top-full mt-1.5 z-30 bg-white rounded-xl shadow-xl border border-slate-100 py-1.5 max-h-60 overflow-y-auto"
                      >
                        {services.map((s) => {
                          const isSelected = selectedService === s.title;
                          return (
                            <button
                              key={s.slug}
                              type="button"
                              onClick={() => {
                                setSelectedService(s.title);
                                setDropdownOpen(false);
                              }}
                              className={`w-full px-4 py-2.5 text-sm text-left flex items-center justify-between transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-blue-50 text-[#0066ff] font-semibold"
                                  : "text-slate-700 hover:bg-slate-50 hover:text-[#0066ff]"
                              }`}
                            >
                              <span>{s.title}</span>
                              {isSelected && (
                                <Check className="w-4 h-4 text-[#0066ff]" />
                              )}
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-[#0066ff] absolute left-3.5 top-3.5" />
                  <textarea
                    rows={5}
                    required
                    placeholder="Your Message / Requirement *"
                    className="w-full rounded-xl bg-white border border-slate-200 pl-10 pr-4 py-3 text-sm text-[#0b1b36] focus:outline-none focus:border-[#0066ff]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0066ff] hover:bg-[#004ec4] text-white px-7 py-3 text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  <span>Submit Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
