"use client";

import React from "react";
import { ApiProductCategory } from "@/lib/products";
import ProductsFilterClient from "@/app/products/ProductsFilterClient";

interface CategoryClientProps {
  data: ApiProductCategory;
  categorySlug: string;
}

export default function CategoryClient({ data, categorySlug }: CategoryClientProps) {
  const title = data.name || "Category";
  const titleParts = title.trim().split(/\s+/);
  const titleLead = titleParts.slice(0, -1).join(" ");
  const titleAccent = titleParts[titleParts.length - 1] || title;

  return (
    <div style={{ backgroundColor: "#ffffff", color: "#111111", minHeight: "100vh" }}>
      {/* HERO SECTION */}
      <section
        style={{
          position: "relative",
          paddingTop: "clamp(4.5rem, 7vw, 6.5rem)",
          paddingBottom: "4rem",
          borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
          backgroundColor: "#ffffff",
        }}
      >
        <div className="padding-global">
          <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1.5rem",
              }}
            >
              <div
                className="label"
                style={{
                  backgroundColor: "#C6203F",
                  padding: "0.5rem 1rem",
                  borderRadius: "4px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  width: "fit-content",
                }}
              >
                <div style={{ width: "4px", height: "4px", color: "white" }}>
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
                <div className="t-label-1-rg text-weight-semibold" style={{ color: "white" }}>
                  Products
                </div>
              </div>

              <h1 data-reveal="true" className="t-heading-1-md" style={{ margin: 0 }}>
                {titleLead ? `${titleLead} ` : ""}
                <span className="text-brand-red">{titleAccent}</span>
              </h1>
              <p className="t-paragraph-1-rg" style={{ margin: 0, color: "rgba(17, 17, 17, 0.68)" }}>
                Explore our comprehensive range of high-performance {title.toLowerCase()} engineered for demanding commercial, off-highway, and automotive applications.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ProductsFilterClient categories={[data]} hideCategoryHeading={true} />
    </div>
  );
}
