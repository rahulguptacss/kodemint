import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import About from "../../components/sections/About";
import Process from "../../components/sections/Process";
import CtaBanner from "../../components/sections/CtaBanner";
import Testimonials from "../../components/sections/Testimonials";
import Footer from "../../components/sections/Footer";
import { common, sections } from "../../components/types";

export const metadata = {
  title: "About Us | KODEMINT",
  description: sections.about.description,
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb title="About Us" items={[{ label: "About Us" }]} />
        <About data={sections.about} hideButton />
        <Process data={sections.process} />
        <CtaBanner data={sections.cta} />
        <Testimonials data={sections.testimonials} />
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
