import type { ReactNode } from "react";
import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Faq from "../../components/sections/Faq";
import CtaBanner from "../../components/sections/CtaBanner";
import Footer from "../../components/sections/Footer";
import { common, pages, sections } from "../../components/types";

const sectionMap: Record<string, ReactNode> = {
  Faq: <Faq data={sections.faq} />,
  CtaBanner: <CtaBanner data={sections.cta} />,
};

export const metadata = {
  title: pages.faq.metadata.title,
  description: pages.faq.metadata.description,
};

export default function FaqPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb title="Faqs" items={[{ label: "Faqs" }]} />
        {pages.faq.components.map((block) => (
          <div key={block.key}>{sectionMap[block.component]}</div>
        ))}
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
