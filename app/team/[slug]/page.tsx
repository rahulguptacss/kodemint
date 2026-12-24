import { notFound } from "next/navigation";
import Header from "../../../components/sections/Header";
import Breadcrumb from "../../../components/sections/Breadcrumb";
import TeamDetail from "../../../components/sections/TeamDetail";
import Footer from "../../../components/sections/Footer";
import { common, sections } from "../../../components/types";

export function generateStaticParams() {
  return sections.team.members.map((m) => ({ slug: m.slug }));
}

export default async function TeamDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = sections.team.members.find((m) => m.slug === slug);
  if (!member) notFound();

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b36]">
      <Header data={common.Header} />
      <main className="flex-1">
        <Breadcrumb
          title="Team detail"
          items={[
            { label: "Our Team", href: "/team" },
            { label: member.name },
          ]}
        />
        <TeamDetail member={member} />
      </main>
      <Footer data={common.Footer} />
    </div>
  );
}
