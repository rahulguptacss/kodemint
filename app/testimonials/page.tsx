import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Testimonials from "../../components/sections/Testimonials";
import Footer from "../../components/sections/Footer";
import { common, sections } from "../../components/types";

export const metadata = {
  title: "Testimonials | KODEMINT",
  description: sections.testimonials.subtitle,
};

export default function TestimonialsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb title="Testimonials" items={[{ label: "Testimonials" }]} />
        <Testimonials data={sections.testimonials} variant="grid" />
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
