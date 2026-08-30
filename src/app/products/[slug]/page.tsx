import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchProductByName, fetchProductSlugs, parseProductData } from "@/lib/products";
import ProductDetailClient from "./ProductDetailClient";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = await fetchProductSlugs();
  return slugs.map((item: any) => ({
    slug: typeof item === "string" ? item : item.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProductByName(slug);
  const data = parseProductData(product, slug);

  return {
    title: `${data.title} | Indication Instruments`,
    description: data.shortDescription,
    openGraph: {
      title: `${data.title} | Indication Instruments`,
      description: data.shortDescription,
      images: [data.featuredImage],
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const product = await fetchProductByName(slug);

  // Parse the product data with resilient fallbacks
  const data = parseProductData(product, slug);

  return <ProductDetailClient data={data} slug={slug} />;
}
