export const PRODUCTS_API_BASE = "https://indication-client-api.vichu.xyz";

export interface ApiProduct {
  product_id: number;
  product_name: string;
  slug: string;
  featured_image_url?: string | null;
  image_1_url?: string | null;
  is_active?: boolean;
}

export interface ApiProductSubcategory {
  id: number;
  name: string;
  slug: string;
  children?: ApiProductSubcategory[];
  launched?: ApiProduct[];
  upcoming?: ApiProduct[];
}

export interface ApiProductCategory {
  id: number;
  name: string;
  slug: string;
  children: ApiProductSubcategory[];
  launched?: ApiProduct[];
  upcoming?: ApiProduct[];
}

export interface ProductSpecification {
  name: string;
  value: string;
}

export interface ProductContentSection {
  id?: number;
  section_order?: number;
  section_type?: string;
  heading?: string;
  content?: {
    html?: string;
    answer?: string;
  };
}

export interface ProductDetails {
  product_id: number;
  title: string;
  slug: string;
  short_description?: string;
  specifications?: ProductSpecification[];
  content_sections?: ProductContentSection[];
  category_id?: number;
  category_name?: string;
  category_slug?: string;
  featured_image_url?: string | null;
  image_1_url?: string | null;
  image_2_url?: string | null;
  image_3_url?: string | null;
  is_active?: boolean;
  is_launched?: boolean;
}

export interface ParsedHighlightPoint {
  index: string;
  title: string;
  description: string;
}

export interface ParsedWhyUsPoint {
  index: string;
  title: string;
  description: string;
}

export interface ParsedFaq {
  question: string;
  answer: string;
}

export interface ParsedProductData {
  title: string;
  categoryName: string;
  label: string;
  shortDescription: string;
  overviewHtml: string;
  featuredImage: string;
  highlights: ParsedHighlightPoint[];
  specifications: Array<{ heading: string; detail: string; tone: "dark" | "light" }>;
  features: string[];
  whyUsPoints: ParsedWhyUsPoint[];
  faqs: ParsedFaq[];
}

/**
 * Recursively collect all launched and upcoming products under any category/subcategory node.
 */
export function getAllProductsFromNode(node: ApiProductCategory | ApiProductSubcategory | any): ApiProduct[] {
  if (!node) return [];
  const list: ApiProduct[] = [];
  if (Array.isArray(node.launched)) {
    list.push(...node.launched.filter((p: any) => p && p.is_active !== false));
  }
  if (Array.isArray(node.upcoming)) {
    list.push(...node.upcoming.filter((p: any) => p && p.is_active !== false));
  }
  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      list.push(...getAllProductsFromNode(child));
    }
  }
  const seen = new Set<string | number>();
  return list.filter((p) => {
    const key = p.product_id || p.slug;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/**
 * Extract distinct clickable family groups for the dropdown.
 */
export function getFlatFamilies(category: ApiProductCategory): Array<{ name: string; slug: string; models: ApiProduct[] }> {
  if (!category) return [];
  const results: Array<{ name: string; slug: string; models: ApiProduct[] }> = [];

  function traverse(node: ApiProductSubcategory) {
    const directModels = [...(node.launched || []), ...(node.upcoming || [])].filter((p) => p && p.is_active !== false);
    const allModels = getAllProductsFromNode(node);

    if (node.children && node.children.length > 0) {
      if (directModels.length > 0) {
        results.push({ name: node.name, slug: node.slug, models: directModels });
      }
      for (const child of node.children) {
        traverse(child);
      }
    } else {
      results.push({ name: node.name, slug: node.slug, models: allModels });
    }
  }

  for (const child of category.children || []) {
    traverse(child);
  }

  return results;
}

export async function fetchProductsTree(): Promise<ApiProductCategory[]> {
  try {
    const isBrowser = typeof window !== 'undefined';
    const url = isBrowser ? '/api/products' : `${PRODUCTS_API_BASE}/products/`;
    const res = await fetch(url, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error fetching products tree:", error);
    return [];
  }
}

export async function fetchProductSlugs(): Promise<string[]> {
  try {
    const res = await fetch(`${PRODUCTS_API_BASE}/products/slugs`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error fetching product slugs:", error);
    return [];
  }
}

export async function fetchProductByName(productName: string): Promise<ProductDetails | null> {
  try {
    const res = await fetch(`${PRODUCTS_API_BASE}/products/${encodeURIComponent(productName)}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error(`Error fetching product [${productName}]:`, error);
    return null;
  }
}

function stripHtml(html: string): string {
  return (html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export function parseProductData(product: ProductDetails | null, fallbackSlug?: string): ParsedProductData {
  const title = product?.title || (fallbackSlug ? fallbackSlug.replace(/-/g, " ").toUpperCase() : "Product");
  const categoryName = product?.category_name || "Instrumentation";
  const label = title.length > 20 ? (product?.slug?.toUpperCase() || title.slice(0, 16)) : title;
  const shortDescription = product?.short_description || `High-performance ${categoryName.toLowerCase()} engineered by Indication Instruments for demanding commercial, off-highway, and automotive applications.`;
  
  // Extract all content section HTML
  const sections = product?.content_sections || [];
  const combinedHtml = sections.map((s) => s.content?.html || "").join("\n");

  // Overview paragraph extraction
  let overviewHtml = "";
  const pMatches = combinedHtml.match(/<p[^>]*>([\s\S]*?)<\/p>/gi) || [];
  if (pMatches.length > 0) {
    overviewHtml = pMatches.slice(0, 2).map((p) => stripHtml(p)).join(" ");
  }

  // Extract Key Highlights (from <li> with strong title, or sections with Key Features)
  const highlights: ParsedHighlightPoint[] = [];
  const liMatches = combinedHtml.match(/<li[^>]*>([\s\S]*?)<\/li>/gi) || [];

  for (const li of liMatches) {
    const strongMatch = li.match(/<strong[^>]*>([\s\S]*?)<\/strong>[:\s-–]*(.*)/i);
    if (strongMatch) {
      const hTitle = stripHtml(strongMatch[1]).replace(/[:：]$/, "").trim();
      const hDesc = stripHtml(strongMatch[2] || "").trim();
      if (hTitle && hDesc && highlights.length < 8) {
        highlights.push({
          index: String(highlights.length + 1).padStart(2, "0"),
          title: hTitle,
          description: hDesc,
        });
      }
    }
  }

  // Fallback highlights from specifications if fewer than 4 were found in HTML
  if (highlights.length < 4 && product?.specifications && product.specifications.length > 0) {
    for (const spec of product.specifications) {
      if (highlights.length >= 8) break;
      highlights.push({
        index: String(highlights.length + 1).padStart(2, "0"),
        title: spec.name,
        description: spec.value,
      });
    }
  }



  // Specifications
  const specifications: Array<{ heading: string; detail: string; tone: "dark" | "light" }> = [];
  if (product?.specifications && product.specifications.length > 0) {
    product.specifications.forEach((spec, idx) => {
      specifications.push({
        heading: spec.name,
        detail: spec.value,
        tone: idx % 2 === 0 ? "dark" : "light",
      });
    });
  }

  // Features List
  const features: string[] = [];
  const h2Parts = combinedHtml.split(/<h2[^>]*>/i);
  let featuresSectionHtml = "";
  for (const part of h2Parts) {
    const headingMatch = part.match(/^([^<]*)<\/h2>/i);
    if (headingMatch) {
      const headingText = headingMatch[1].trim();
      // Look for a heading that contains "Features" but NOT "Key Features"
      if (/features/i.test(headingText) && !/key\s+features/i.test(headingText)) {
        featuresSectionHtml = part;
        break;
      }
    }
  }

  if (featuresSectionHtml) {
    const featureLis = featuresSectionHtml.match(/<li[^>]*>([\s\S]*?)<\/li>/gi) || [];
    for (const li of featureLis) {
      const clean = stripHtml(li);
      if (clean && !features.includes(clean) && clean.length > 3 && clean.length < 200) {
        features.push(clean);
      }
    }
  } else {
    for (const li of liMatches) {
      if (!/<strong/i.test(li)) {
        const clean = stripHtml(li);
        if (clean && !features.includes(clean) && clean.length > 5 && clean.length < 200) {
          features.push(clean);
        }
      }
    }
  }

  // Why Us points
  const whyUsPoints: ParsedWhyUsPoint[] = [];
  let whyUsSectionHtml = "";
  for (const part of h2Parts) {
    const headingMatch = part.match(/^([^<]*)<\/h2>/i);
    if (headingMatch) {
      const headingText = headingMatch[1].trim();
      if (/why\s*choose/i.test(headingText)) {
        whyUsSectionHtml = part;
        break;
      }
    }
  }

  if (!whyUsSectionHtml) {
    const whyUsSection = sections.find((s) => /why\s*choose/i.test(s.heading || ""));
    if (whyUsSection?.content?.html) {
      whyUsSectionHtml = whyUsSection.content.html;
    }
  }

  if (whyUsSectionHtml) {
    const wLis = whyUsSectionHtml.match(/<li[^>]*>([\s\S]*?)<\/li>/gi) || [];
    wLis.forEach((wli, i) => {
      const clean = stripHtml(wli);
      const colonIdx = clean.indexOf(":");
      let ptTitle = "";
      let ptDesc = clean;
      if (colonIdx > 0 && colonIdx < 35) {
        ptTitle = clean.slice(0, colonIdx).trim();
        ptDesc = clean.slice(colonIdx + 1).trim();
      } else {
        const words = clean.split(" ");
        ptTitle = words.slice(0, 3).join(" ");
        ptDesc = clean;
      }
      whyUsPoints.push({
        index: String(i + 1).padStart(2, "0"),
        title: ptTitle,
        description: ptDesc,
      });
    });
  }



  // Handle relative image urls or null
  let featuredImage = product?.featured_image_url || "";

  // Extract FAQs
  const faqs: ParsedFaq[] = [];
  const faqSections = sections.filter((s) => s.section_type === "faq");
  for (const f of faqSections) {
    if (f.heading && f.content?.answer) {
      faqs.push({
        question: f.heading,
        answer: f.content.answer,
      });
    }
  }

  return {
    title,
    categoryName,
    label,
    shortDescription,
    overviewHtml,
    featuredImage,
    highlights,
    specifications,
    features,
    whyUsPoints,
    faqs,
  };
}
