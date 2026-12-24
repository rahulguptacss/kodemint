import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Services from "../../components/sections/Services";
import Footer from "../../components/sections/Footer";
import { common, sections } from "../../components/types";

export const metadata = {
  title: "Our Services | KODEMINT",
  description: "Explore KODEMINT IT, Web Development, Cyber Security, and UI/UX Design services.",
};

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb title="Our Services" items={[{ label: "Services" }]} />
        <Services data={sections.services} limit={0} />
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
