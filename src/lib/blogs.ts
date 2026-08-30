export const BLOGS_API_BASE = "https://indication-client-api.vichu.xyz";

export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
}

export interface BlogSEO {
  id: number;
  reference_type: string;
  reference_id: number;
  meta_title: string | null;
  meta_description: string | null;
  canonical_url: string | null;
  target_keywords: string | null;
  is_active: boolean;
}

export interface BlogMedia {
  id: number;
  file_name?: string;
  cloudinary_public_id?: string;
  url: string;
  mime_type?: string;
  file_size?: number | null;
  width?: number | null;
  height?: number | null;
  alt_text?: string | null;
}

export interface BlogSection {
  id: number;
  blog_id: number;
  section_order: number;
  section_type: "heading" | "paragraph" | "image" | "table" | "faq" | "list" | string;
  heading?: string | null;
  content?: any;
  is_active: boolean;
}

export interface BlogItem {
  id: number;
  category_id: number | null;
  category_name?: string;
  title: string;
  slug: string;
  status: string;
  published_at: string | null;
  is_featured: boolean;
  is_active: boolean;
  view_count: number;
  seo?: BlogSEO | null;
  blog_media?: BlogMedia[];
  media?: BlogMedia[];
  sections?: BlogSection[];
  featured_media?: BlogMedia | null;
}

export interface BlogsResponse {
  blogs: BlogItem[];
  total: number;
  skip: number;
  limit: number;
}

export function resolveMediaUrl(url?: string | null): string {
  if (!url) return "/assets/blog thumbnail.webp";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  if (url.startsWith("/")) return `${BLOGS_API_BASE}${url}`;
  return `${BLOGS_API_BASE}/${url}`;
}

export async function fetchBlogCategories(): Promise<BlogCategory[]> {
  try {
    const res = await fetch(`${BLOGS_API_BASE}/blogs/categories`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
    console.error("Error fetching blog categories:", error);
    return [];
  }
}

export async function fetchBlogs(limit = 100, skip = 0): Promise<BlogsResponse> {
  try {
    const [blogsRes, categories] = await Promise.all([
      fetch(`${BLOGS_API_BASE}/blogs?limit=${limit}&skip=${skip}`, {
        next: { revalidate: 60 },
      }),
      fetchBlogCategories(),
    ]);

    if (!blogsRes.ok) {
      return { blogs: [], total: 0, skip: 0, limit };
    }

    const data: BlogsResponse = await blogsRes.json();
    const categoryMap = new Map(categories.map((c) => [c.id, c.name]));

    const enrichedBlogs = (data.blogs || [])
      .filter((b) => b.is_active !== false && b.status === "published")
      .map((b) => ({
        ...b,
        category_name: b.category_id ? categoryMap.get(b.category_id) || "General" : "General",
      }));

    return {
      ...data,
      blogs: enrichedBlogs,
      total: enrichedBlogs.length,
    };
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return { blogs: [], total: 0, skip: 0, limit };
  }
}

export async function fetchBlogBySlug(slug: string): Promise<BlogItem | null> {
  try {
    const [blogRes, categories] = await Promise.all([
      fetch(`${BLOGS_API_BASE}/blogs/${encodeURIComponent(slug)}`, {
        next: { revalidate: 60 },
      }),
      fetchBlogCategories(),
    ]);

    if (!blogRes.ok) return null;

    const blog: BlogItem = await blogRes.json();
    const categoryMap = new Map(categories.map((c) => [c.id, c.name]));

    return {
      ...blog,
      category_name: blog.category_id ? categoryMap.get(blog.category_id) || "General" : "General",
    };
  } catch (error) {
    console.error(`Error fetching blog [${slug}]:`, error);
    return null;
  }
}
