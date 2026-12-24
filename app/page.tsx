import type { ReactNode } from "react";
import Header from "../components/sections/Header";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Services from "../components/sections/Services";
import Process from "../components/sections/Process";
import CtaBanner from "../components/sections/CtaBanner";
import Testimonials from "../components/sections/Testimonials";
import Blog from "../components/sections/Blog";
import Footer from "../components/sections/Footer";
import { common, pages, sections } from "../components/types";

const sectionMap: Record<string, ReactNode> = {
  Hero: <Hero data={sections.hero} />,
  About: <About data={sections.about} />,
  Services: <Services data={sections.services} />,
  Process: <Process data={sections.process} />,
  CtaBanner: <CtaBanner data={sections.cta} />,
  Testimonials: <Testimonials data={sections.testimonials} />,
  Blog: <Blog data={sections.blog} />,
};

export const metadata = {
  title: pages.home.metadata.title,
  description: pages.home.metadata.description,
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        {pages.home.components.map((block) => (
          <div key={block.key}>{sectionMap[block.component]}</div>
        ))}
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
