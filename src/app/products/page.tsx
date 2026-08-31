import React from "react";
import { Metadata } from "next";
import {
  fetchProductsTree,
  ApiProductCategory,
  ApiProduct,
} from "@/lib/products";
import ProductsFilterClient from "./ProductsFilterClient";

export const metadata: Metadata = {
  title: "All Products | Indication Instruments",
  description:
    "Browse Indication Instruments clusters, displays, gauges, sensors, and switches for commercial, off-highway, and automotive applications.",
};

function isUpcoming(product: ApiProduct, upcoming?: ApiProduct[]) {
  return Boolean(upcoming?.some((item) => item.product_id === product.product_id));
}

export default async function ProductsPage() {
  const categories = await fetchProductsTree();

  return (
    <div style={{ backgroundColor: "#ffffff", color: "#111111", minHeight: "100vh" }}>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .products-index-filters {
              display: flex;
              flex-wrap: wrap;
              gap: 0.4rem;
            }
            .products-index-filters .blog-posts-filters-category {
              width: auto;
              background: rgba(12, 12, 12, 0.05);
            }
            .products-index-filters .blog-posts-filters-category:hover {
              background: #C6203F;
              color: #ffffff;
            }
            .products-grid {
              display: grid;
              grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
              gap: 2rem;
            }
            .product-card {
              background: #ffffff;
              border: 1px solid rgba(0,0,0,0.08);
              border-radius: 12px;
              transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
              display: flex;
              flex-direction: column;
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
            @media (max-width: 767px) {
              .products-index-hero {
                padding-top: 5.5rem !important;
                padding-bottom: 2rem !important;
              }
            }
          `,
        }}
      />

      <section
        className="products-index-hero"
        style={{
          position: "relative",
          paddingTop: "6.5rem",
          paddingBottom: "2.5rem",
          backgroundColor: "#ffffff",
          borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
        }}
      >
        <div className="padding-global">
          <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "1.25rem",
                maxWidth: "100%",
              }}
            >
              <div
                className="label is-black"
                style={{ backgroundColor: "#C6203F", color: "#ffffff", border: "none" }}
              >
                <div className="icon-embed-custom w-embed" style={{ color: "white" }}>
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
                All <span className="text-brand-red">products</span>
              </h1>
              <p className="t-paragraph-1-rg" style={{ margin: 0, color: "rgba(17, 17, 17, 0.68)" }}>
                Clusters, displays, gauges, sensors, and switches. Jump to a category or open a model for specifications and datasheets.
              </p>
            </div>


          </div>
        </div>
      </section>

      <ProductsFilterClient categories={categories} />
    </div>
  );
}
