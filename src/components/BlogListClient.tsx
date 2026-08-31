"use client";

import React, { useState, useMemo } from "react";
import { BlogItem, BlogCategory, resolveMediaUrl } from "@/lib/blogs";
import BackgroundRippleEffect from "@/components/ui/background-ripple-effect";

interface Props {
  initialBlogs: BlogItem[];
  categories: BlogCategory[];
}

export default function BlogListClient({ initialBlogs, categories }: Props) {
  const [activeCategory, setActiveCategory] = useState("All");

  // Dynamic category list starting with "All"
  const categoryNames = useMemo(() => {
    const names = new Set<string>();
    names.add("All");
    categories.forEach((c) => {
      if (c.name) names.add(c.name);
    });
    initialBlogs.forEach((b) => {
      if (b.category_name) names.add(b.category_name);
    });
    return Array.from(names);
  }, [categories, initialBlogs]);

  const sortedAndFilteredBlogs = useMemo(() => {
    let filtered = initialBlogs;
    if (activeCategory !== "All") {
      filtered = filtered.filter(
        (post) => (post.category_name || "General").toLowerCase() === activeCategory.toLowerCase()
      );
    }
    // Sort by latest date (descending)
    return [...filtered].sort((a, b) => {
      const dateA = a.published_at ? new Date(a.published_at).getTime() : 0;
      const dateB = b.published_at ? new Date(b.published_at).getTime() : 0;
      return dateB - dateA;
    });
  }, [activeCategory, initialBlogs]);

  return (
    <div style={{ backgroundColor: "#ffffff", color: "#111111", minHeight: "100vh", fontFamily: "var(--font-funnel-sans), sans-serif" }}>
      <style>{`
        @media screen and (max-width: 991px) {
          .blogs-hero-section {
            padding-top: 2.5rem !important;
            padding-bottom: 2rem !important;
          }
        }
      `}</style>

      {/* HEADER SECTION */}
      <section
        className="blogs-hero-section"
        style={{
          position: "relative",
          padding: "8rem 0 4rem 0",
          borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
          backgroundColor: "#ffffff",
          overflow: "hidden",
        }}
      >
        <BackgroundRippleEffect />
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "750px",
            height: "450px",
            background:
              "radial-gradient(ellipse at center, rgba(198, 32, 63, 0.05) 0%, transparent 65%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
        <div style={{ position: "relative", zIndex: 10, width: "100%", pointerEvents: "none" }}>
        <div className="padding-global">
          <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ maxWidth: "800px", pointerEvents: "auto" }}>
              <div
                className="label is-black"
                style={{
                  backgroundColor: "#C6203F",
                  color: "#ffffff",
                  border: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.5rem 1rem",
                  borderRadius: "4px",
                  marginBottom: "1.5rem",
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
                  style={{ fontSize: "0.8rem", letterSpacing: "1px", textTransform: "uppercase" }}
                >
                  BLOGS
                </div>
              </div>

              <h1
                data-reveal="true"
                className="t-heading-1-md"
                style={{
                  marginBottom: "1.5rem",
                  margin: 0,
                }}
              >
                Latest <span className="text-brand-red">Blogs</span>
              </h1>
              <p style={{ fontSize: "1.25rem", color: "rgba(17, 17, 17, 0.75)", lineHeight: 1.6 }}>
                Insights, product updates, and perspectives on the frontier of self-driving laboratories.
              </p>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* BLOGS CONTENT */}
      <section style={{ padding: "4rem 0 8rem 0" }}>
        <div className="padding-global">
          <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
            {/* Categories Filter */}
            {categoryNames.length > 1 && (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                  justifyContent: "center",
                  marginBottom: "4rem",
                }}
              >
                {categoryNames.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    style={{
                      padding: "0.5rem 1.25rem",
                      borderRadius: "12px",
                      fontWeight: 600,
                      fontSize: "0.95rem",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      border:
                        activeCategory === category
                          ? "1px solid #111111"
                          : "1px solid rgba(0, 0, 0, 0.1)",
                      backgroundColor: activeCategory === category ? "#111111" : "#ffffff",
                      color: activeCategory === category ? "#ffffff" : "#111111",
                      boxShadow:
                        activeCategory === category ? "0 4px 12px rgba(0,0,0,0.1)" : "none",
                      fontFamily: "inherit",
                    }}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}

            {/* Blog Grid */}
            {sortedAndFilteredBlogs.length > 0 ? (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
                  gap: "3rem 2rem",
                }}
              >
                {sortedAndFilteredBlogs.map((post) => {
                  let imgUrl = post.featured_media?.url;
                  if (!imgUrl && post.blog_media && post.blog_media.length > 0) {
                    const first = post.blog_media.find((m: any) => m.is_featured) || post.blog_media[0];
                    imgUrl = (first as any)?.media?.url || first.url;
                  }
                  const resolvedImg = resolveMediaUrl(imgUrl);

                  const formattedDate = post.published_at
                    ? new Date(post.published_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : null;

                  return (
                    <a
                      key={post.id}
                      href={`/blog/${post.slug}`}
                      style={{
                        textDecoration: "none",
                        color: "inherit",
                        display: "flex",
                        flexDirection: "column",
                        height: "100%",
                        transition: "transform 0.2s",
                        transform: "translateY(0)",
                      }}
                      onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
                      onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                    >
                      <div
                        style={{
                          borderRadius: "16px",
                          overflow: "hidden",
                          aspectRatio: "16/10",
                          position: "relative",
                          marginBottom: "1.5rem",
                          border: "1px solid rgba(0,0,0,0.05)",
                          backgroundColor: "#f4f5f7",
                        }}
                      >
                        <img
                          src={resolvedImg}
                          alt={post.title}
                          loading="lazy"
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", flexGrow: 1 }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "1rem",
                            marginBottom: "1rem",
                          }}
                        >
                          <span
                            style={{
                              fontSize: "0.85rem",
                              fontWeight: 700,
                              color: "#C6203F",
                              textTransform: "uppercase",
                              letterSpacing: "1px",
                            }}
                          >
                            {post.category_name || "General"}
                          </span>
                          {formattedDate && (
                            <span style={{ fontSize: "0.85rem", color: "rgba(17,17,17,0.5)" }}>
                              {formattedDate}
                            </span>
                          )}
                        </div>

                        <h3
                          style={{
                            fontSize: "1.4rem",
                            fontWeight: 700,
                            lineHeight: 1.3,
                            marginBottom: "1.5rem",
                          }}
                        >
                          {post.title}
                        </h3>

                        {/* Author Details */}
                        <div
                          style={{
                            marginTop: "auto",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.75rem",
                            borderTop: "1px solid rgba(0,0,0,0.08)",
                            paddingTop: "1.25rem",
                          }}
                        >
                          <img
                            src="/assets/indication/favicon.webp"
                            alt="Indication Instruments"
                            style={{
                              width: "36px",
                              height: "36px",
                              borderRadius: "50%",
                              objectFit: "contain",
                              backgroundColor: "#f4f5f7",
                              padding: "3px",
                              border: "1px solid rgba(0, 0, 0, 0.08)",
                            }}
                          />
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "0.35rem",
                              flexWrap: "wrap",
                            }}
                          >
                            <span
                              style={{
                                fontWeight: 700,
                                fontSize: "0.95rem",
                                color: "#111111",
                              }}
                            >
                              Indication Instruments
                            </span>
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              aria-label="Verified"
                              style={{
                                display: "inline-block",
                                verticalAlign: "middle",
                                flexShrink: 0,
                              }}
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
                          </div>
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            ) : (
              <div
                style={{
                  textAlign: "center",
                  padding: "6rem 0",
                  color: "rgba(17, 17, 17, 0.5)",
                  border: "1px dashed rgba(0,0,0,0.1)",
                  borderRadius: "16px",
                }}
              >
                <h3 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.5rem" }}>
                  No posts found
                </h3>
                <p>Check back later for more updates in this category.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
