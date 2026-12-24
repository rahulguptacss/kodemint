import Header from "../../components/sections/Header";
import Breadcrumb from "../../components/sections/Breadcrumb";
import Blog from "../../components/sections/Blog";
import Footer from "../../components/sections/Footer";
import { common, sections } from "../../components/types";

export const metadata = {
  title: "Blogs | KODEMINT",
  description: sections.blog.subtitle,
};

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb title="Our Blogs" items={[{ label: "Blogs" }]} />
        <Blog data={sections.blog} limit={0} />
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
