"use client";

import React, { useMemo } from "react";
import { ApiProductCategory, ApiProductSubcategory } from "@/lib/products";

interface CategoryClientProps {
  data: ApiProductCategory;
  categorySlug: string;
}

export default function CategoryClient({ data, categorySlug }: CategoryClientProps) {
  // Use a sleek, premium design.
  const title = data.name || "Category";

  // Organize families/subcategories
  const families = useMemo(() => {
    return data.children || [];
  }, [data]);

  return (
    <>
      <div className="global-styles">
        <style dangerouslySetInnerHTML={{ __html: `
          .category-hero {
            position: relative;
            padding: 10rem 2rem 6rem;
            background: linear-gradient(180deg, #111111 0%, #1a1a1a 100%);
            color: #ffffff;
            overflow: hidden;
            border-bottom: 1px solid rgba(255,255,255,0.1);
          }
          .category-hero::before {
            content: "";
            position: absolute;
            top: -50%;
            left: -10%;
            width: 120%;
            height: 150%;
            background: radial-gradient(circle at 50% 0%, rgba(198,32,63,0.15) 0%, transparent 60%);
            pointer-events: none;
          }
          .family-section {
            padding: 4rem 2rem;
            border-bottom: 1px solid rgba(0,0,0,0.05);
          }
          .family-section:nth-child(even) {
            background-color: #f9f9f9;
          }
          .product-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 2rem;
            margin-top: 2rem;
          }
          .product-card {
            background: #ffffff;
            border: 1px solid rgba(0,0,0,0.08);
            border-radius: 12px;
            padding: 1.5rem;
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
            display: flex;
            flex-direction: column;
            gap: 1rem;
            text-decoration: none;
            color: inherit;
            position: relative;
            overflow: hidden;
          }
          .product-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 12px 24px rgba(0,0,0,0.06);
            border-color: rgba(198,32,63,0.3);
          }
          .product-card::after {
            content: "";
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 3px;
            background: #C6203F;
            transform: scaleX(0);
            transform-origin: left;
            transition: transform 0.3s ease;
          }
          .product-card:hover::after {
            transform: scaleX(1);
          }
          .product-card-title {
            font-size: 1.125rem;
            font-weight: 600;
            color: #111111;
            margin: 0;
          }
          .product-card-badge {
            display: inline-block;
            padding: 0.25rem 0.75rem;
            background: rgba(198,32,63,0.1);
            color: #C6203F;
            font-size: 0.75rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            border-radius: 100px;
            width: fit-content;
          }
        `}} />
      </div>

      <main className="main-wrapper max-width-full">
        {/* Hero Section */}
        <section className="category-hero">
          <div className="container-large" style={{ margin: "0 auto", position: "relative", zIndex: 1 }}>
            <div
              className="label"
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                color: "#ffffff",
                padding: "0.5rem 1rem",
                borderRadius: "4px",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                marginBottom: "1.5rem",
                backdropFilter: "blur(4px)",
              }}
            >
              <div className="t-label-1-rg text-weight-semibold" style={{ letterSpacing: "0.05em" }}>
                PRODUCT CATEGORY
              </div>
            </div>
            <h1 className="t-heading-1-md" style={{ marginBottom: "1rem" }}>
              {title}
            </h1>
            <p className="t-paragraph-1-rg" style={{ maxWidth: "600px", color: "rgba(255,255,255,0.7)" }}>
              Explore our comprehensive range of high-performance {title.toLowerCase()} engineered for demanding commercial, off-highway, and automotive applications.
            </p>
          </div>
        </section>

        {/* Categories Sections */}
        {families.map((family: ApiProductSubcategory) => {
          const directModels = [
            ...(family.launched || []),
            ...(family.upcoming || []),
          ].filter((p) => p && p.is_active !== false);

          if (directModels.length === 0) return null;

          return (
            <section key={family.id} id={family.slug} className="family-section">
              <div className="container-large" style={{ margin: "0 auto" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <h2 className="t-heading-3-md" style={{ color: "#111111", margin: 0 }}>
                    {family.name}
                  </h2>
                  <p className="t-paragraph-3-rg" style={{ color: "rgba(0,0,0,0.6)" }}>
                    View our selection of {family.name.toLowerCase()} products below.
                  </p>
                </div>

                <div className="product-grid">
                  {directModels.map((product) => (
                    <a
                      key={product.product_id}
                      href={`/products/${product.slug}`}
                      className="product-card"
                    >
                      <div className="product-card-badge">
                        {family.upcoming?.find(p => p.product_id === product.product_id) ? 'Upcoming' : 'Launched'}
                      </div>
                      <h3 className="product-card-title">{product.product_name}</h3>
                      <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: "0.5rem", color: "#C6203F", fontSize: "0.875rem", fontWeight: 600 }}>
                        View Details
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </section>
          );
        })}

        {families.length === 0 && (
          <section className="family-section" style={{ textAlign: "center", padding: "8rem 2rem" }}>
            <h3 className="t-heading-4-md" style={{ color: "rgba(0,0,0,0.5)" }}>
              No products found for this category.
            </h3>
          </section>
        )}
      </main>
    </>
  );
}
