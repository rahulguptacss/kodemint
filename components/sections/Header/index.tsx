"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import type { HeaderData } from "../../types";

function SocialIcon({ icon }: { icon: string }) {
  switch (icon.toLowerCase()) {
    case "facebook":
      return (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
        </svg>
      );
    case "youtube":
      return (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case "instagram":
    default:
      return (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      );
  }
}

export default function Header({ data }: { data: HeaderData }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileSubOpen, setMobileSubOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setMobileSubOpen(null);
  }, [pathname]);

  return (
    <>
      {/* Top Info Bar (scrolls away) */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="bg-gradient-to-r from-[#06246e] via-[#072b82] to-[#06246e] text-white text-xs py-2.5"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href={`mailto:${data.topbar.email}`}
              className="inline-flex items-center gap-1.5 hover:text-blue-200 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-white/90" />
              <span>{data.topbar.email}</span>
            </a>
            <span className="hidden sm:inline text-white/40">|</span>
            <a
              href={`tel:${data.topbar.phone.replace(/\s+/g, "")}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-blue-200 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-white/90" />
              <span>{data.topbar.phone}</span>
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-white/90">Follow Us :</span>
            <span className="hidden sm:inline text-white/40">|</span>
            <div className="flex items-center gap-3">
              {data.topbar.socials.map((s) => (
                <a
                  key={s.icon}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.icon}
                  className="text-white/90 hover:text-blue-200 hover:scale-110 transition-all"
                >
                  <SocialIcon icon={s.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Sticky Main Navigation Bar */}
      <header
        className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-200 ${
          scrolled ? "shadow-md" : "border-b border-slate-100"
        }`}
      >
        <div className="relative z-50 bg-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[76px] flex items-center justify-between gap-3">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <img
              src={data.logo_image}
              alt={data.logo_text}
              className="h-14 sm:h-16 lg:h-[82px] -my-2 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
            {data.links.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              if (link.sublinks && link.sublinks.length > 0) {
                return (
                  <div
                    key={link.name}
                    className="relative group"
                    onMouseEnter={() => setOpenDropdown(link.name)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Link
                      href={link.href}
                      className={`relative inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? "text-[#0a389e] font-semibold"
                          : "text-slate-800 hover:text-[#0a389e]"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
                      {isActive && (
                        <motion.span
                          layoutId="kodemint-nav-active"
                          className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0a389e] rounded-full"
                        />
                      )}
                    </Link>

                    <AnimatePresence>
                      {openDropdown === link.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.16 }}
                          className="absolute left-0 top-full pt-1.5 w-52 z-50"
                        >
                          <div className="bg-white rounded-xl shadow-xl border border-slate-100 py-2">
                            {link.sublinks.map((sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                className="block px-4 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-[#0a389e] transition-colors"
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-[#0a389e] font-semibold"
                      : "text-slate-800 hover:text-[#0a389e]"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="kodemint-nav-active"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0a389e] rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Divider + CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <span
              className="hidden lg:inline-block h-7 w-px bg-slate-200"
              aria-hidden="true"
            />
            <Link
              href={data.button_link}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0a389e] hover:bg-[#06246e] text-white px-3 sm:px-6 py-1.5 sm:py-2.5 text-[11px] sm:text-sm font-semibold whitespace-nowrap shadow-sm transition-colors group"
            >
              <span>{data.button_text}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setMobileOpen(false)}
                className="fixed inset-0 top-0 z-40 bg-[#06246e]/30 backdrop-blur-xs lg:hidden"
              />
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="absolute left-0 right-0 top-full z-50 lg:hidden bg-white border-t border-slate-100 border-b border-slate-200 shadow-2xl max-h-[calc(100vh-80px)] overflow-y-auto"
              >
              <div className="px-4 py-4 space-y-1">
                {data.links.map((link, idx) => {
                  const hasSub = link.sublinks && link.sublinks.length > 0;
                  const isSubOpen = mobileSubOpen === link.name;
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);

                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.03 }}
                    >
                      {hasSub ? (
                        <div className="rounded-xl overflow-hidden">
                          <button
                            type="button"
                            onClick={() =>
                              setMobileSubOpen(isSubOpen ? null : link.name)
                            }
                            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                              isActive || isSubOpen
                                ? "bg-blue-50 text-[#0a389e] font-semibold"
                                : "text-slate-800 hover:bg-slate-50"
                            }`}
                          >
                            <span>{link.name}</span>
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                isSubOpen ? "rotate-180 text-[#0a389e]" : ""
                              }`}
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {isSubOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.22, ease: "easeInOut" }}
                                className="overflow-hidden"
                              >
                                <div className="ml-3 pl-3 my-1 border-l-2 border-[#0a389e]/30 space-y-1 bg-slate-50/70 rounded-r-xl py-1.5">
                                  {link.sublinks!.map((sub) => (
                                    <Link
                                      key={sub.href}
                                      href={sub.href}
                                      className={`block px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                                        pathname === sub.href
                                          ? "text-[#0a389e] bg-blue-50 font-semibold"
                                          : "text-slate-600 hover:text-[#0a389e] hover:bg-white"
                                      }`}
                                    >
                                      {sub.name}
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={link.href}
                          className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                            isActive
                              ? "bg-blue-50 text-[#0a389e] font-semibold"
                              : "text-slate-800 hover:bg-slate-50"
                          }`}
                        >
                          {link.name}
                        </Link>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      </header>
    </>
  );
}
