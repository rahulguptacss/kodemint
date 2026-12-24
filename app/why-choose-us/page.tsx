import type { ReactNode } from "react";
import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import WhyChooseUs from "../../components/sections/WhyChooseUs";
import CtaBanner from "../../components/sections/CtaBanner";
import Footer from "../../components/sections/Footer";
import { common, pages, sections } from "../../components/types";

const sectionMap: Record<string, ReactNode> = {
  WhyChooseUs: <WhyChooseUs data={sections.why_choose_us} />,
  CtaBanner: <CtaBanner data={sections.cta} />,
};

export const metadata = {
  title: pages["why-choose-us"].metadata.title,
  description: pages["why-choose-us"].metadata.description,
};

export default function WhyChooseUsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb title="Why Choose Us" items={[{ label: "Why Choose Us" }]} />
        {pages["why-choose-us"].components.map((block) => (
          <div key={block.key}>{sectionMap[block.component]}</div>
        ))}
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
