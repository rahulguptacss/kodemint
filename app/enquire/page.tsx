import type { ReactNode } from "react";
import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Enquire from "../../components/sections/Enquire";
import Footer from "../../components/sections/Footer";
import { common, pages, sections } from "../../components/types";

const sectionMap: Record<string, ReactNode> = {
  Enquire: <Enquire services={sections.services.items} />,
};

export const metadata = {
  title: pages.enquire.metadata.title,
  description: pages.enquire.metadata.description,
};

export default function EnquirePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb title="Enquire Now" items={[{ label: "Enquire Now" }]} />
        {pages.enquire.components.map((block) => (
          <div key={block.key}>{sectionMap[block.component]}</div>
        ))}
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
