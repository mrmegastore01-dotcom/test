import { Metadata } from "next";
import { COLLECTIONS, VIRTUAL_COLLECTIONS, getCollectionMeta } from "@/lib/mockData";
import CollectionPageClient from "@/components/product/CollectionPageClient";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  const real = COLLECTIONS.map((c) => ({ slug: c.slug }));
  const virtual = Object.keys(VIRTUAL_COLLECTIONS).map((slug) => ({ slug }));
  return [...real, ...virtual];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const meta = getCollectionMeta(params.slug);
  return {
    title: meta?.name ?? params.slug,
    description: meta?.description,
  };
}

export default function CollectionPage({ params }: Props) {
  return <CollectionPageClient slug={params.slug} />;
}
