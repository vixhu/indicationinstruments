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
    const res = await fetch(`${PRODUCTS_API_BASE}/products/`, {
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

export async function fetchProductByName(productName: string): Promise<any | null> {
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
