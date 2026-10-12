import type { Metadata } from "next";
import { getCreative } from "@/data/creative";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getCreative(slug);
  if (!item) return {};
  return {
    title: `${item.name} a Bamako`,
    description: item.summary.slice(0, 160),
    alternates: { canonical: `/creations/${item.slug}` },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
