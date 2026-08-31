export const CAREERS_API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://indication-client-api.vichu.xyz";

export interface CareerSEO {
  meta_title?: string | null;
  meta_description?: string | null;
  canonical_url?: string | null;
  og_title?: string | null;
  og_description?: string | null;
  og_image_id?: number | null;
  target_keywords?: string | null;
}

export interface CareerJob {
  id: number;
  title: string;
  slug: string;
  department: string;
  location: string;
  employment_type: string;
  description?: { text?: string } | string | null;
  experience_min_years?: string | null;
  salary_min?: number | null;
  salary_max?: number | null;
  salary_currency?: string | null;
  status: string;
  featured?: boolean;
  form_id?: number | null;
  posted_at?: string | null;
  closing_date?: string | null;
}

export interface CareersListResponse {
  seo?: CareerSEO | null;
  data: CareerJob[];
}

export interface CareerDetailResponse {
  seo?: CareerSEO | null;
  data: CareerJob;
}

export function formatEmploymentType(type?: string | null): string {
  if (!type) return "";
  return type
    .split(/[-_]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join("-");
}

export function formatSalary(job: CareerJob): string {
  if (job.salary_min == null && job.salary_max == null) return "";
  const currency = job.salary_currency || "";
  const format = (n: number) =>
    new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
  if (job.salary_min != null && job.salary_max != null) {
    return `${currency} ${format(job.salary_min)} – ${format(job.salary_max)}`.trim();
  }
  const value = job.salary_min ?? job.salary_max;
  return value != null ? `${currency} ${format(value)}`.trim() : "";
}

export function getJobDescriptionHtml(job: CareerJob): string {
  if (!job.description) return "";
  const html = typeof job.description === "string" ? job.description : job.description.text || "";
  return html.replace(/<p>\s*(<br\s*\/?>)?\s*<\/p>/gi, "");
}

function normalizeJobList(json: unknown): CareerJob[] {
  if (Array.isArray(json)) return json as CareerJob[];
  if (!json || typeof json !== "object") return [];
  const record = json as Record<string, unknown>;
  if (Array.isArray(record.data)) return record.data as CareerJob[];
  if (Array.isArray(record.careers)) return record.careers as CareerJob[];
  if (Array.isArray(record.results)) return record.results as CareerJob[];
  if (record.data && typeof record.data === "object" && !Array.isArray(record.data)) {
    return [record.data as CareerJob];
  }
  return [];
}

function normalizeJob(json: unknown): CareerJob | null {
  if (!json || typeof json !== "object") return null;
  const record = json as Record<string, unknown>;
  const candidate = (record.data && typeof record.data === "object" && !Array.isArray(record.data)
    ? record.data
    : record) as CareerJob;
  if (!candidate?.slug && !candidate?.title) return null;
  return candidate;
}

export async function fetchCareers(): Promise<CareersListResponse> {
  try {
    const res = await fetch(`${CAREERS_API_BASE}/careers/`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return { data: [] };
    const json = await res.json();
    const jobs = normalizeJobList(json)
      .filter((job) => job.status !== "closed")
      .sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    return {
      seo: json?.seo ?? null,
      data: jobs,
    };
  } catch (error) {
    console.error("Error fetching careers:", error);
    return { data: [] };
  }
}

export async function fetchCareerBySlug(slug: string): Promise<CareerDetailResponse | null> {
  try {
    const res = await fetch(`${CAREERS_API_BASE}/careers/${encodeURIComponent(slug)}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    const job = normalizeJob(json);
    if (!job) return null;
    return { seo: json?.seo ?? null, data: job };
  } catch (error) {
    console.error("Error fetching career by slug:", error);
    return null;
  }
}
