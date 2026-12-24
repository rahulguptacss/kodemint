import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Legal from "../../components/sections/Legal";
import Footer from "../../components/sections/Footer";
import { common, sections } from "../../components/types";

export const metadata = {
  title: "Disclaimer | KODEMINT",
};

export default function DisclaimerPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb title="Disclaimer" items={[{ label: "Disclaimer" }]} />
        <Legal data={sections.legal.disclaimer} />
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
