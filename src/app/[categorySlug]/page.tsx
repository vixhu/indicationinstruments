import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryClient from "./CategoryClient";

interface Props {
  params: Promise<{ categorySlug: string }>;
}

export function generateStaticParams() {
  return [
    { categorySlug: "digital-displays" },
    { categorySlug: "instrument-clusters" },
    { categorySlug: "gauges" },
    { categorySlug: "sensors-switches" },
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categorySlug } = await params;
  
  const formattedTitle = categorySlug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return {
    title: `${formattedTitle} | Indication Instruments`,
    description: `Explore our range of ${formattedTitle.toLowerCase()}.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { categorySlug } = await params;

  const allowed = ["digital-displays", "instrument-clusters", "gauges", "sensors-switches"];
  if (!allowed.includes(categorySlug)) {
    notFound();
  }

  const res = await fetch(
    `https://indication-client-api.vichu.xyz/product-categories/${categorySlug}`,
    {
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) {
    notFound();
  }

  const data = await res.json();

  return <CategoryClient data={data} categorySlug={categorySlug} />;
}
