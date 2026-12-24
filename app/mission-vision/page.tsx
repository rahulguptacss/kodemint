import type { ReactNode } from "react";
import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Mission from "../../components/sections/Mission";
import Vision from "../../components/sections/Vision";
import CtaBanner from "../../components/sections/CtaBanner";
import Footer from "../../components/sections/Footer";
import { common, pages, sections } from "../../components/types";

const sectionMap: Record<string, ReactNode> = {
  Mission: <Mission data={sections.mission} />,
  Vision: <Vision data={sections.vision} />,
  CtaBanner: <CtaBanner data={sections.cta} />,
};

export const metadata = {
  title: pages["mission-vision"].metadata.title,
  description: pages["mission-vision"].metadata.description,
};

export default function MissionVisionPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb
          title="Mission & Vision"
          items={[{ label: "Mission & Vision" }]}
        />
        {pages["mission-vision"].components.map((block) => (
          <div key={block.key}>{sectionMap[block.component]}</div>
        ))}
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
