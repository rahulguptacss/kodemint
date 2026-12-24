import Header from "../../components/sections/Header";
import Legal from "../../components/sections/Legal";
import Footer from "../../components/sections/Footer";
import { common, sections } from "../../components/types";

export const metadata = {
  title: "Privacy Policy | KODEMINT",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        <Legal data={sections.legal.privacy} />
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
