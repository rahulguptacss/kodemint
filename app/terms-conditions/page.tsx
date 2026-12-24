import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Legal from "../../components/sections/Legal";
import Footer from "../../components/sections/Footer";
import { common, sections } from "../../components/types";

export const metadata = {
  title: "Terms and Conditions | KODEMINT",
};

export default function TermsConditionsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb title="Terms and Conditions" items={[{ label: "Terms and Conditions" }]} />
        <Legal data={sections.legal.terms} />
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
