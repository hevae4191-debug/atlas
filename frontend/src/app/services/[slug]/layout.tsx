import type { Metadata } from "next";
import { getPack } from "@/data/packs";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pack = getPack(slug);
  if (!pack) return {};
  return {
    title: `Pack ${pack.name} : ${pack.price}`,
    description: pack.summary.slice(0, 160),
    alternates: { canonical: `/services/${pack.slug}` },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
