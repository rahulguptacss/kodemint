import { notFound } from "next/navigation";
import Header from "../../../components/sections/Header";
import Breadcrumb from "../../../components/sections/Breadcrumb";
import BlogDetail from "../../../components/sections/BlogDetail";
import Footer from "../../../components/sections/Footer";
import { common, sections } from "../../../components/types";

export function generateStaticParams() {
  return sections.blog.items.map((p) => ({ slug: p.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = sections.blog.items.find((p) => p.slug === slug);
  if (!post) notFound();

  const recentPosts = sections.blog.items
    .filter((p) => p.slug !== slug)
    .slice(0, 5);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb
          title="Blogs Detail"
          items={[{ label: "Blogs", href: "/blog" }, { label: post.title }]}
        />
        <BlogDetail post={post} recentPosts={recentPosts} />
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
