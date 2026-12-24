"use client";

import { useState } from "react";
import {
  ArrowRight,
  Building2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  User,
} from "lucide-react";
import { motion } from "framer-motion";
import type { ContactSectionData } from "../../types";

export default function Contact({ data }: { data: ContactSectionData }) {
  const [submitted, setSubmitted] = useState(false);

  const infoItems = [
    { icon: MapPin, label: "Our Location", value: data.address },
    { icon: Phone, label: "Call Us", value: data.phone },
    { icon: Mail, label: "Email Us", value: data.email },
    { icon: Clock, label: "Working Hours", value: data.hours },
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

        {/* Form + Contact Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Form Card */}
          <div className="lg:col-span-7 bg-[#f4f7fc] rounded-2xl p-6 sm:p-8 border border-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <h3 className="text-xl font-bold text-[#0b1b36]">
                Send Us a Message
              </h3>
              <span className="w-10 h-[2.5px] bg-[#0066ff] rounded-full" />
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-2 bg-white rounded-xl p-6">
                <h4 className="text-lg font-bold text-[#0b1b36]">
                  Thank You for Reaching Out!
                </h4>
                <p className="text-sm text-slate-600">
                  Our team will get back to you shortly.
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
                      placeholder="Your Name"
                      className="w-full rounded-xl bg-white border border-slate-200 pl-10 pr-4 py-3 text-sm text-[#0b1b36] focus:outline-none focus:border-[#0066ff]"
                    />
                  </div>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#0066ff] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="Your Email"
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
                      placeholder="Phone Number"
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

                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-[#0066ff] absolute left-3.5 top-3.5" />
                  <textarea
                    rows={4}
                    required
                    placeholder="Your Message"
                    className="w-full rounded-xl bg-white border border-slate-200 pl-10 pr-4 py-3 text-sm text-[#0b1b36] focus:outline-none focus:border-[#0066ff]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0066ff] hover:bg-[#004ec4] text-white px-7 py-3 text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Right Info List */}
          <div className="lg:col-span-5 divide-y divide-slate-200">
            {infoItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-start gap-4 py-5 first:pt-2 last:pb-2"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#eef4ff] text-[#0066ff] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0b1b36] text-base">
                      {item.label}
                    </h4>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Map */}
        <div className="mt-12 rounded-2xl overflow-hidden border border-slate-200/80 shadow-md bg-[#f4f7fc]">
          <div className="px-5 py-3.5 bg-white border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0b1b36]">
              <MapPin className="w-4 h-4 text-[#0066ff] shrink-0" />
              <span>{data.address}</span>
            </div>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(
                data.address
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0066ff] hover:underline"
            >
              <span>Open in Google Maps</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="relative w-full h-[260px] sm:h-[360px]">
            <iframe
              title="Office Location Map"
              width="100%"
              height="100%"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                data.address
              )}&z=13&output=embed`}
              className="w-full h-full border-0 block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
