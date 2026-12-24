import type { ReactNode } from "react";
import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Projects from "../../components/sections/Projects";
import Footer from "../../components/sections/Footer";
import { common, pages, sections } from "../../components/types";

const sectionMap: Record<string, ReactNode> = {
  Projects: <Projects data={sections.projects} />,
};

export const metadata = {
  title: pages.projects.metadata.title,
  description: pages.projects.metadata.description,
};

export default function ProjectsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb title="Our Projects" items={[{ label: "Our Projects" }]} />
        {pages.projects.components.map((block) => (
          <div key={block.key}>{sectionMap[block.component]}</div>
        ))}
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
