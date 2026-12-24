import type { ReactNode } from "react";
import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Awards from "../../components/sections/Awards";
import Footer from "../../components/sections/Footer";
import { common, pages, sections } from "../../components/types";

const sectionMap: Record<string, ReactNode> = {
  Awards: <Awards data={sections.awards} />,
};

export const metadata = {
  title: pages.awards.metadata.title,
  description: pages.awards.metadata.description,
};

export default function AwardsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb title="Awards" items={[{ label: "Awards" }]} />
        {pages.awards.components.map((block) => (
          <div key={block.key}>{sectionMap[block.component]}</div>
        ))}
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
