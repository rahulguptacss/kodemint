import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbProps {
  title: string;
  items: { label: string; href?: string }[];
  image?: string;
}

export default function Breadcrumb({
  title,
  items,
  image = "/images/breadcrumb.webp",
}: BreadcrumbProps) {
  return (
    <section className="relative bg-[#0b1b36] text-white min-h-[200px] sm:min-h-[240px] flex items-center overflow-hidden">
      {/* Background Image */}
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#07162d]/90 via-[#07162d]/70 to-[#07162d]/40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight">
          {title}
        </h1>
      </div>

      {/* Bottom-left white breadcrumb pill */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="inline-flex items-center gap-2 bg-white text-slate-700 px-4 py-2 rounded-t-lg text-xs sm:text-sm font-medium shadow-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[#003FD9] hover:underline"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            {items.map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-1.5"
              >
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                {item.href ? (
                  <Link
                    href={item.href}
                    className="hover:text-[#003FD9] transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-slate-700 font-semibold">
                    {item.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
