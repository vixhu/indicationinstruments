import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchBlogBySlug, resolveMediaUrl, BlogSection } from "@/lib/blogs";
import BlogArticleFaq from "@/components/BlogArticleFaq";
import BlogNewsletter from "@/components/BlogNewsletter";
import BlogArticleShare from "@/components/BlogArticleShare";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Blog Not Found | Indication Instruments",
    };
  }

  const title = blog.seo?.meta_title || blog.title;
  const description = blog.seo?.meta_description || `Read ${blog.title} on Indication Instruments.`;
  const image = blog.featured_media?.url ? resolveMediaUrl(blog.featured_media.url) : "/assets/blog thumbnail.webp";

  return {
    title: `${title} | Indication Instruments`,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: image }],
    },
  };
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/--+/g, "-")
    .trim();
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const heroImage = blog.featured_media?.url
    ? resolveMediaUrl(blog.featured_media.url)
    : "/assets/blog thumbnail.webp";

  const formattedDate = blog.published_at
    ? new Date(blog.published_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  const sortedSections = [...(blog.sections || [])]
    .filter((s) => s.is_active !== false)
    .sort((a, b) => (a.section_order || 0) - (b.section_order || 0));


  return (
    <>
      <div className="blog-article">
        <div className="color-schemes w-embed">
          <style
            dangerouslySetInnerHTML={{
              __html: `
/* Color Schemes Controls*/
<meta name="relume-color-schemes" content="false"/>

  .color-scheme-1 {
/*All sections should point to Color Scheme 1*/

  }

  .color-scheme-2 {
    --color-scheme-1--text: var(--color-scheme-2--text);
    --color-scheme-1--background: var(--color-scheme-2--background);
    --color-scheme-1--foreground: var(--color-scheme-2--foreground);
    --color-scheme-1--border: var(--color-scheme-2--border);
    --color-scheme-1--accent: var(--color-scheme-2--accent);
  }

  .color-scheme-3 {
    --color-scheme-1--text: var(--color-scheme-3--text);
    --color-scheme-1--background: var(--color-scheme-3--background);
    --color-scheme-1--foreground: var(--color-scheme-3--foreground);
    --color-scheme-1--border: var(--color-scheme-3--border);
    --color-scheme-1--accent: var(--color-scheme-3--accent);
  }

  .color-scheme-4 {
    --color-scheme-1--text: var(--color-scheme-4--text);
    --color-scheme-1--background: var(--color-scheme-4--background);
    --color-scheme-1--foreground: var(--color-scheme-4--foreground);
    --color-scheme-1--border: var(--color-scheme-4--border);
    --color-scheme-1--accent: var(--color-scheme-4--accent);
  }

  .color-scheme-5 {
    --color-scheme-1--text: var(--color-scheme-5--text);
    --color-scheme-1--background: var(--color-scheme-5--background);
    --color-scheme-1--foreground: var(--color-scheme-5--foreground);
    --color-scheme-1--border: var(--color-scheme-5--border);
    --color-scheme-1--accent: var(--color-scheme-5--accent);
  }

  .color-scheme-6 {
    --color-scheme-1--text: var(--color-scheme-6--text);
    --color-scheme-1--background: var(--color-scheme-6--background);
    --color-scheme-1--foreground: var(--color-scheme-6--foreground);
    --color-scheme-1--border: var(--color-scheme-6--border);
    --color-scheme-1--accent: var(--color-scheme-6--accent);
  }

  .color-scheme-7 {
    --color-scheme-1--text: var(--color-scheme-7--text);
    --color-scheme-1--background: var(--color-scheme-7--background);
    --color-scheme-1--foreground: var(--color-scheme-7--foreground);
    --color-scheme-1--border: var(--color-scheme-7--border);
    --color-scheme-1--accent: var(--color-scheme-7--accent);
  }

  .color-scheme-8 {
    --color-scheme-1--text: var(--color-scheme-8--text);
    --color-scheme-1--background: var(--color-scheme-8--background);
    --color-scheme-1--foreground: var(--color-scheme-8--foreground);
    --color-scheme-1--border: var(--color-scheme-8--border);
    --color-scheme-1--accent: var(--color-scheme-8--accent);
  }

  .color-scheme-9 {
    --color-scheme-1--text: var(--color-scheme-9--text);
    --color-scheme-1--background: var(--color-scheme-9--background);
    --color-scheme-1--foreground: var(--color-scheme-9--foreground);
    --color-scheme-1--border: var(--color-scheme-9--border);
    --color-scheme-1--accent: var(--color-scheme-9--accent);
  }

  .color-scheme-10 {
    --color-scheme-1--text: var(--color-scheme-10--text);
    --color-scheme-1--background: var(--color-scheme-10--background);
    --color-scheme-1--foreground: var(--color-scheme-10--foreground);
    --color-scheme-1--border: var(--color-scheme-10--border);
    --color-scheme-1--accent: var(--color-scheme-10--accent);
  }
  
/* Inherit slider dot colors */
.w-slider-dot {
  background-color: var(--color-scheme-1--text);
  opacity: 0.20;
}

.w-slider-dot.w-active {
  background-color: var(--color-scheme-1--text);
  opacity: 1;
}

/* Override .w-slider-nav-invert styles */
.w-slider-nav-invert .w-slider-dot {
  background-color: var(--color-scheme-1--text) !important;
  opacity: 0.20 !important;
}

.w-slider-nav-invert .w-slider-dot.w-active {
  background-color: var(--color-scheme-1--text) !important;
  opacity: 1 !important;
}
`,
            }}
          />
        </div>

        <style
          dangerouslySetInnerHTML={{
            __html: `
              .text-rich-text p {
                margin-top: 0 !important;
                margin-bottom: 1.15rem !important;
                line-height: 1.75 !important;
              }
              .text-rich-text p:last-child {
                margin-bottom: 0 !important;
              }
              .text-rich-text p:empty,
              .text-rich-text p:has(> br:only-child) {
                display: none !important;
                margin: 0 !important;
                padding: 0 !important;
              }
              .text-rich-text h2 {
                font-size: clamp(1.85rem, 3.2vw, 2.4rem) !important;
                font-weight: 800 !important;
                line-height: 1.25 !important;
                margin-top: 2.75rem !important;
                margin-bottom: 1rem !important;
                letter-spacing: -0.02em !important;
                color: #111111 !important;
              }
              .text-rich-text h3 {
                font-size: clamp(1.35rem, 2.4vw, 1.75rem) !important;
                font-weight: 700 !important;
                line-height: 1.3 !important;
                margin-top: 2rem !important;
                margin-bottom: 0.75rem !important;
                color: #111111 !important;
              }
              .text-rich-text > div:first-child h2 {
                margin-top: 0 !important;
              }
              .blog-post-header-section .padding-vertical {
                padding-top: 2.5rem !important;
                padding-bottom: 2rem !important;
              }
              @media screen and (max-width: 767px) {
                .blog-post-header-section .padding-vertical {
                  padding-top: 1.25rem !important;
                  padding-bottom: 1rem !important;
                }
                .blog-post-header-image-wrapper {
                  margin-top: 1.5rem !important;
                }
              }
            `,
          }}
        />

        <main
          data-theme="light"
          className="main-wrapper max-width-full"
          style={{ fontFamily: "var(--font-funnel-sans), sans-serif" }}
        >
          <section className="blog-post-header-section">
            <div className="padding-global">
              <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
                <div className="padding-vertical padding-80">
                  <div className="blog-post-header_component">
                    <div className="blog-featured-item-content" style={{ width: "100%", maxWidth: "100%" }}>
                      <div className="blog-featured-item-content-top">
                        <div className="blog-featured-item-content-top-meta" style={{ marginBottom: "1.25rem" }}>
                          <div
                            className="label is-black"
                            style={{
                              backgroundColor: "#C6203F",
                              color: "#ffffff",
                              border: "none",
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "0.5rem",
                              padding: "0.4rem 0.9rem",
                              borderRadius: "4px",
                            }}
                          >
                            <div
                              className="icon-embed-custom w-embed"
                              style={{ width: "6px", height: "6px", display: "flex" }}
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="100%"
                                height="100%"
                                viewBox="0 0 4 4"
                                fill="none"
                                preserveAspectRatio="xMidYMid meet"
                                aria-hidden="true"
                                role="img"
                              >
                                <circle cx={2} cy={2} r={2} fill="currentColor" />
                              </svg>
                            </div>
                            <div
                              className="t-label-1-rg text-weight-semibold"
                              style={{
                                fontSize: "0.8rem",
                                letterSpacing: "1px",
                                textTransform: "uppercase",
                                fontFamily: "var(--font-funnel-sans), sans-serif",
                              }}
                            >
                              {blog.category_name || "BLOG"}
                            </div>
                          </div>
                        </div>
                        <h1
                          style={{
                            fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)",
                            fontWeight: 800,
                            lineHeight: 1.15,
                            marginTop: "1rem",
                            marginBottom: "1.25rem",
                            letterSpacing: "-0.02em",
                          }}
                        >
                          {blog.title}
                        </h1>
                        {blog.seo?.meta_description && (
                          <div
                            className="t-paragraph-2-rg"
                            style={{ fontSize: "1.25rem", lineHeight: 1.6, opacity: 0.8, marginBottom: "1.5rem" }}
                          >
                            {blog.seo.meta_description}
                          </div>
                        )}
                      </div>
                      <div className="blog-featured-item-content-bottom" style={{ marginTop: "1.5rem" }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.85rem",
                            paddingBottom: "1.5rem",
                            borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
                          }}
                        >
                          <img
                            src="/assets/indication/favicon.webp"
                            loading="lazy"
                            alt="Indication Instruments"
                            style={{
                              width: "40px",
                              height: "40px",
                              borderRadius: "50%",
                              objectFit: "contain",
                              backgroundColor: "#f2f4f7",
                              padding: "4px",
                              border: "1px solid rgba(0, 0, 0, 0.08)",
                              flexShrink: 0,
                            }}
                          />
                          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.45rem" }}>
                            <span style={{ fontWeight: 700, fontSize: "1.08rem", color: "#111111" }}>
                              Indication Instruments
                            </span>
                            <svg
                              width="19"
                              height="19"
                              viewBox="0 0 24 24"
                              aria-label="Verified"
                              style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0 }}
                            >
                              <path
                                d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.67-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.34 2.19c-1.39-.46-2.9-.2-3.91.81s-1.27 2.52-.81 3.91c-1.31.67-2.19 1.91-2.19 3.34s.88 2.67 2.19 3.34c-.46 1.39-.2 2.9.81 3.91s2.52 1.27 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.67-.88 3.34-2.19c1.39.46 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34z"
                                fill="#1d9bf0"
                              />
                              <path
                                d="M10.25 16.25l-3.5-3.5 1.41-1.41 2.09 2.09 5.59-5.59 1.41 1.41-7 7z"
                                fill="#ffffff"
                              />
                            </svg>
                            {formattedDate && (
                              <span style={{ color: "rgba(17, 17, 17, 0.5)", fontSize: "0.95rem" }}>
                                · {formattedDate}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    {blog.featured_media?.url && (
                      <div className="blog-post-header-image-wrapper" style={{ marginTop: "2.5rem" }}>
                        <img
                          src={heroImage}
                          loading="lazy"
                          alt={blog.title}
                          className="blog-post-header-image"
                          style={{ width: "100%", height: "auto", maxHeight: "600px", objectFit: "cover", borderRadius: "12px" }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="blog-posts-section">
            <div className="padding-global">
              <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
                <div className="padding-vertical padding-80 no-padding-top-mobile" style={{ paddingBottom: "2.5rem" }}>
                  <div className="blog-posts_component" style={{ display: "block", width: "100%" }}>
                    <div className="blog-post-content" style={{ width: "100%", maxWidth: "100%", margin: "0 auto" }}>
                      <div
                        className="text-rich-text w-richtext"
                        style={{ width: "100%", maxWidth: "100%", fontSize: "1.18rem", lineHeight: 1.85 }}
                      >
                        {sortedSections.map((section) => (
                          <RenderWebflowSection key={section.id} section={section} />
                        ))}
                      </div>

                      {/* NEWSLETTER SUBSCRIPTION */}
                      <BlogNewsletter title={blog.title} slug={blog.slug} />

                      {/* BOTTOM SHARE SECTION */}
                      <BlogArticleShare title={blog.title} slug={blog.slug} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="automated-platform-item-border" />
          </section>
        </main>
      </div>
    </>
  );
}

function RenderWebflowSection({ section }: { section: BlogSection }) {
  const { section_type, heading, content } = section;

  switch (section_type) {
    case "heading": {
      const headingText = heading || (typeof content === "string" ? content : content?.text || "");
      const anchor = slugify(headingText);
      return <h2 id={anchor}>{headingText}</h2>;
    }

    case "paragraph": {
      let rawText = content?.text || (typeof content === "string" ? content : "");
      rawText = rawText
        .replace(/<p>\s*(<br\s*\/?>|&nbsp;|\s)*\s*<\/p>/gi, "")
        .replace(/(<br\s*\/?>\s*){2,}/gi, "");
      return <div className="blog-paragraph-block" dangerouslySetInnerHTML={{ __html: rawText }} />;
    }

    case "image": {
      const src = content?.src || content?.url;
      if (!src) return null;
      const fullUrl = resolveMediaUrl(src);
      return (
        <figure className="w-richtext-align-fullwidth w-richtext-figure-type-image" style={{ margin: "2rem 0" }}>
          <div>
            <img alt={heading || "Article image"} src={fullUrl} loading="lazy" />
          </div>
          {heading && <figcaption>{heading}</figcaption>}
        </figure>
      );
    }

    case "table": {
      const headers: string[] = content?.headers || [];
      const rows: string[][] = content?.rows || [];
      if (!headers.length && !rows.length) return null;

      return (
        <div
          style={{
            margin: "2.5rem 0",
            overflowX: "auto",
            borderRadius: "12px",
            border: "1px solid #e5e7eb",
            backgroundColor: "#ffffff",
          }}
        >
          {heading && (
            <div
              style={{
                padding: "1.25rem 1.5rem",
                borderBottom: "1px solid #e5e7eb",
                backgroundColor: "#f9fafb",
              }}
            >
              <h3
                style={{
                  margin: 0,
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                {heading}
              </h3>
            </div>
          )}
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left",
              fontSize: "0.95rem",
              fontFamily: "var(--font-funnel-sans), sans-serif",
            }}
          >
            {headers.length > 0 && (
              <thead>
                <tr
                  style={{
                    backgroundColor: "#f9fafb",
                    borderBottom: "1px solid #e5e7eb",
                  }}
                >
                  {headers.map((h, i) => (
                    <th
                      key={i}
                      style={{
                        padding: "1rem 1.25rem",
                        fontWeight: 600,
                        color: "#374151",
                        fontSize: "0.85rem",
                        letterSpacing: "0.02em",
                        textTransform: "uppercase",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {rows.map((row, rIndex) => (
                <tr
                  key={rIndex}
                  style={{
                    borderBottom: rIndex === rows.length - 1 ? "none" : "1px solid #f3f4f6",
                    backgroundColor: rIndex % 2 === 1 ? "#fafafa" : "#ffffff",
                  }}
                >
                  {row.map((cell, cIndex) => (
                    <td
                      key={cIndex}
                      style={{
                        padding: "1rem 1.25rem",
                        color: cIndex === 0 ? "#111827" : "#4b5563",
                        fontWeight: cIndex === 0 ? 600 : 400,
                        verticalAlign: "top",
                        lineHeight: 1.6,
                      }}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    case "list": {
      const items: string[] = content?.items || [];
      const isOrdered = content?.ordered === true;
      if (!items.length) return null;

      return (
        <div className="blog-article-list">
          {heading && <h3>{heading}</h3>}
          {isOrdered ? (
            <ol>
              {items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ol>
          ) : (
            <ul>
              {items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      );
    }

    case "faq": {
      const items: Array<{ q: string; a: string }> = content?.items || [];
      if (!items.length) return null;
      return <BlogArticleFaq heading={heading} items={items} />;
    }

    default:
      return null;
  }
}
