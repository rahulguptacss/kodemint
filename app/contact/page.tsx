import type { ReactNode } from "react";
import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Contact from "../../components/sections/Contact";
import Footer from "../../components/sections/Footer";
import { common, pages, sections } from "../../components/types";

const sectionMap: Record<string, ReactNode> = {
  Contact: <Contact data={sections.contact} />,
};

export const metadata = {
  title: pages.contact.metadata.title,
  description: pages.contact.metadata.description,
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb title="Contact Us" items={[{ label: "Contact Us" }]} />
        {pages.contact.components.map((block) => (
          <div key={block.key}>{sectionMap[block.component]}</div>
        ))}
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
