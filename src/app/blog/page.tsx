import React from "react";
import { Metadata } from "next";
import { fetchBlogs, fetchBlogCategories } from "@/lib/blogs";
import BlogListClient from "@/components/BlogListClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blogs & Insights | Indication Instruments",
  description: "Explore engineering insights, heavy machinery instrumentation, and product updates from Indication Instruments.",
};

export default async function BlogPage() {
  const [blogsData, categories] = await Promise.all([
    fetchBlogs(100, 0),
    fetchBlogCategories(),
  ]);

  return (
    <BlogListClient
      initialBlogs={blogsData.blogs || []}
      categories={categories || []}
    />
  );
}
