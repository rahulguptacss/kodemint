import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { FooterData, LinkType } from "../../types";

function SocialIcon({ icon }: { icon: string }) {
  switch (icon.toLowerCase()) {
    case "facebook":
      return (
        <svg
          className="h-[18px] w-[18px] fill-current"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );

    case "linkedin":
      return (
        <svg
          className="h-[18px] w-[18px] fill-current"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
        </svg>
      );

    case "youtube":
      return (
        <svg
          className="h-[18px] w-[18px] fill-current"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );

    default:
      return null;
  }
}

/* ================= FOOTER COLUMN ================= */

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: LinkType[];
}) {
  return (
    <div className="min-w-0">
      <h4 className="text-lg font-bold leading-tight tracking-[-0.02em] text-white xl:text-xl">
        {title}
      </h4>

      {/* Blue Heading Underline */}
      <div className="mb-3.5 mt-2 h-[3px] w-[42px] rounded-full bg-[#0866F5]" />

      {/* Navigation Links */}
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.href + link.name}>
            <Link
              href={link.href}
              className="group inline-flex items-center gap-2.5 text-sm font-normal leading-[1.4] text-[#F1F3F5] transition-colors duration-300 hover:text-[#2684FF] xl:text-[15px]"
            >
              <ChevronRight
                className="h-4 w-4 shrink-0 stroke-[2] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />

              <span>{link.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ================= MAIN FOOTER ================= */

export default function Footer({
  data,
}: {
  data: FooterData;
}) {
  const columns = [
    {
      title: data.quick_links_title,
      links: data.quick_links,
    },
    {
      title: data.company_links_title,
      links: data.company_links,
    },
    {
      title: data.resources_links_title,
      links: data.resources_links,
    },
    {
      title: data.legal_links_title,
      links: data.legal_links,
    },
  ];

  return (
    <footer className="relative isolate overflow-hidden bg-[#111B27] text-white">

      {/* ================= BACKGROUND WAVES ================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Blue Ambient Glow */}
        <div className="absolute -bottom-24 -right-28 h-[330px] w-[650px] rounded-full bg-[#004BE5]/20 blur-[85px]" />

        {/* Bottom Right Wave Design */}
        <svg
          className="absolute bottom-0 right-0 h-[220px] w-[65%] min-w-[480px] sm:h-[260px]"
          viewBox="0 0 900 280"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <linearGradient
              id="footerWaveBlue"
              x1="300"
              y1="0"
              x2="900"
              y2="280"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#111B27" />
              <stop offset="0.55" stopColor="#102640" />
              <stop offset="1" stopColor="#0046C7" />
            </linearGradient>

            <linearGradient
              id="footerWaveDark"
              x1="200"
              y1="0"
              x2="900"
              y2="280"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#111B27" />
              <stop offset="1" stopColor="#0B1725" />
            </linearGradient>
          </defs>

          <path
            d="M0 280C160 260 245 180 390 142C530 104 630 128 745 85C810 61 860 35 900 0V280H0Z"
            fill="url(#footerWaveBlue)"
            opacity="0.65"
          />

          <path
            d="M200 280C330 210 400 166 530 151C665 135 795 150 900 72V224C800 275 680 238 580 280H200Z"
            fill="url(#footerWaveDark)"
          />

          <path
            d="M570 280C680 238 810 260 900 208V280H570Z"
            fill="#0045D5"
            opacity="0.25"
          />
        </svg>
      </div>

      {/* ================= FOOTER CONTAINER ================= */}

      <div className="relative mx-auto max-w-[1440px] px-5 pb-5 pt-9 sm:px-8 sm:pt-11 lg:px-10 lg:pt-12">

        <div className="grid grid-cols-2 items-start gap-x-6 gap-y-10 lg:grid-cols-[1.65fr_1fr_1fr_0.9fr_0.95fr] lg:gap-x-7 xl:gap-x-11">

          {/* ================= BRAND COLUMN ================= */}

          <div className="relative col-span-2 lg:col-span-1 lg:pr-7 xl:pr-10">

            {/* Vertical Separator */}
            <div
              aria-hidden="true"
              className="absolute bottom-3 right-0 top-3 hidden w-px bg-white/15 lg:block"
            />

            {/* Logo */}
            <Link
              href="/"
              className="inline-flex max-w-full items-center -ml-2 -mb-2"
            >
              <img
                src={data.logo_image}
                alt={data.logo_text}
                className="h-auto max-h-[96px] w-full max-w-[310px] object-contain object-left"
              />
            </Link>

            {/* Brand Description */}
            <p className="mt-1.5 max-w-[310px] text-sm leading-[1.5] text-[#F1F3F5] xl:text-[15px]">
              {data.description}
            </p>

            {/* Social Media Icons */}
            <div className="mt-6 flex flex-wrap items-center gap-[18px]">
              {data.socials.map((social) => (
                <a
                  key={social.icon}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.icon}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/90 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#0866F5] hover:bg-[#0866F5] hover:shadow-[0_5px_20px_rgba(8,102,245,0.35)]"
                >
                  <SocialIcon icon={social.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* ================= DYNAMIC LINK COLUMNS ================= */}

          {columns.map((column) => (
            <FooterColumn
              key={column.title}
              title={column.title}
              links={column.links}
            />
          ))}
        </div>

        {/* ================= COPYRIGHT ================= */}

        <div className="mt-10 border-t border-white/40 pt-6 sm:mt-11 lg:mt-[43px]">
          <p className="text-sm font-normal leading-relaxed text-white sm:text-base xl:text-[17px]">
            {data.copyright}
            {data.powered_by && (
              <a
                href={data.powered_by.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#2684FF] hover:underline"
              >
                {data.powered_by.label}
              </a>
            )}
          </p>
        </div>

      </div>
    </footer>
  );
}