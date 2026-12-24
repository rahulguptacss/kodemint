import type { ReactNode } from "react";
import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Team from "../../components/sections/Team";
import CtaBanner from "../../components/sections/CtaBanner";
import Footer from "../../components/sections/Footer";
import { common, pages, sections } from "../../components/types";

const sectionMap: Record<string, ReactNode> = {
  Team: <Team data={sections.team} />,
  CtaBanner: <CtaBanner data={sections.cta} />,
};

export const metadata = {
  title: pages.team.metadata.title,
  description: pages.team.metadata.description,
};

export default function TeamPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb title="Our Team" items={[{ label: "Our Team" }]} />
        {pages.team.components.map((block) => (
          <div key={block.key}>{sectionMap[block.component]}</div>
        ))}
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
