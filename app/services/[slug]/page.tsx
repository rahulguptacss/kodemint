import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  Settings,
  Target,
  TrendingUp,
} from "lucide-react";
import Header from "../../../components/sections/Header";
import Breadcrumb from "../../../components/sections/Breadcrumb";
import Footer from "../../../components/sections/Footer";
import { common, sections } from "../../../components/types";

export function generateStaticParams() {
  return sections.services.items.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = sections.services.items.find((s) => s.slug === slug);
  if (!service) notFound();

  const pillars = service.pillars ?? [];
  const getPillarIcon = (icon: string) => {
    switch (icon.toLowerCase()) {
      case "settings":
        return Settings;
      case "trending":
        return TrendingUp;
      case "target":
      default:
        return Target;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb
          title="Services Details"
          items={[
            { label: "Services", href: "/services" },
            { label: service.title },
          ]}
        />

        <section className="py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-8 lg:gap-10 items-start">
            {/* Left Sticky Sidebar */}
            <aside className="space-y-6 lg:sticky lg:top-24 order-2 lg:order-1">
              {/* Our Services List */}
              <div className="bg-[#f4f7fc] rounded-2xl p-6 border border-slate-100">
                <h3 className="text-lg font-bold text-[#0b1b36] mb-4">
                  Our Services
                </h3>
                <div className="space-y-2.5">
                  {sections.services.items.map((item) => {
                    const isActive = item.slug === service.slug;
                    return (
                      <Link
                        key={item.slug}
                        href={`/services/${item.slug}`}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                          isActive
                            ? "bg-[#0066ff] text-white shadow-md shadow-[#0066ff]/25"
                            : "bg-white text-slate-700 hover:bg-blue-50 hover:text-[#0066ff]"
                        }`}
                      >
                        <span>{item.title}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Talk to Our Experts Card */}
              <div className="relative rounded-2xl bg-gradient-to-br from-[#06246e] via-[#083596] to-[#0a46b5] text-white p-7 text-center overflow-hidden shadow-lg">
                <div className="w-12 h-12 mx-auto rounded-full bg-white/15 border border-white/25 flex items-center justify-center mb-4">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold leading-snug">
                  Talk to Our Experts
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-blue-100 leading-relaxed">
                  Get personalized guidance for your business needs.
                </p>
                <div className="mt-5 pt-4 border-t border-white/15">
                  <a
                    href={`tel:${sections.contact.phone.replace(/\s+/g, "")}`}
                    className="block text-lg font-extrabold text-white hover:text-blue-200 transition-colors"
                  >
                    {sections.contact.phone}
                  </a>
                  <span className="text-xs text-blue-200">Call Us Today</span>
                </div>
              </div>
            </aside>

            {/* Right Main Content */}
            <div className="space-y-7 order-1 lg:order-2">
              <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-64 sm:h-[380px] object-cover"
                />
              </div>

              {/* Service Detail Title Bar */}
              <div className="bg-[#f0f5ff] rounded-xl px-5 py-3.5 flex flex-wrap items-center gap-2 text-sm sm:text-base">
                <span className="font-bold text-[#0044b3]">Service Detail:</span>
                <span className="font-bold text-[#0b1b36]">{service.title}</span>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {service.description}
              </p>

              {/* Service Overview */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-bold text-[#0b1b36]">
                    Service Overview
                  </h2>
                  <span className="w-10 h-[2.5px] bg-[#0066ff] rounded-full" />
                </div>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {service.full_description}
                </p>
              </div>

              {/* Main Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center pt-2">
                <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-100">
                  <img
                    src={service.image}
                    alt={`${service.title} features`}
                    className="w-full h-56 object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <h3 className="text-xl font-bold text-[#0b1b36]">
                      Main Features
                    </h3>
                    <span className="w-8 h-[2.5px] bg-[#0066ff] rounded-full" />
                  </div>
                  <ul className="space-y-3">
                    {service.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#0066ff] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 3 Highlight Rows */}
              <div className="space-y-3.5 pt-2">
                {pillars.map((pillar) => {
                  const Icon = getPillarIcon(pillar.icon);
                  return (
                    <div
                      key={pillar.title}
                      className="bg-[#f4f7fc] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4 border border-slate-100"
                    >
                      <div className="flex items-center gap-4 sm:w-56 shrink-0">
                        <div className="w-11 h-11 rounded-xl bg-white shadow-xs flex items-center justify-center text-[#0b1b36] shrink-0">
                          <Icon className="w-6 h-6 stroke-[1.6]" />
                        </div>
                        <h4 className="font-bold text-[#0b1b36] text-base leading-tight">
                          {pillar.title}
                        </h4>
                      </div>
                      <div className="hidden sm:block w-px h-10 bg-slate-200" />
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {pillar.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
