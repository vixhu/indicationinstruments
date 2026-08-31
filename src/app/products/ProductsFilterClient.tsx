"use client";

import React, { useState } from "react";
import { ApiProductCategory, ApiProduct, getFlatFamilies, getAllProductsFromNode } from "@/lib/products";

interface ProductsFilterClientProps {
  categories: ApiProductCategory[];
}

function isUpcoming(product: ApiProduct, upcoming?: ApiProduct[]) {
  return Boolean(upcoming?.some((item) => item.product_id === product.product_id));
}

function ProductTile({
  product,
  index,
  upcoming,
  familyName,
}: {
  product: ApiProduct;
  index: number;
  upcoming: boolean;
  familyName: string;
}) {
  const imageUrl = product.featured_image_url || product.image_1_url || "https://indication-client-api.vichu.xyz/assets/placeholder.png";

  return (
    <a href={`/products/${product.slug}`} className="product-card">
      <div style={{ position: 'relative', width: '100%', paddingTop: '75%', backgroundColor: '#f9f9f9', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
        <img
          src={imageUrl}
          alt={product.product_name}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        {upcoming && (
          <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(198,32,63,0.1)', color: '#C6203F', fontSize: '0.75rem', fontWeight: 700, padding: '0.25rem 0.75rem', borderRadius: '100px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Upcoming
          </div>
        )}
      </div>
      <div style={{ padding: '2rem 1.5rem 1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#111111', margin: '0 0 1rem' }}>
          {product.product_name}
        </h3>
        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#C6203F', fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.05em' }}>
          View Product
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </a>
  );
}

export default function ProductsFilterClient({ categories }: ProductsFilterClientProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredCategories = activeFilter === "all"
    ? categories
    : categories.filter(c => c.slug === activeFilter);

  return (
    <>
      <div className="padding-global" style={{ paddingBottom: "2rem" }}>
        <div className="container-large">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '2rem' }}>
            <button
              onClick={() => setActiveFilter("all")}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: activeFilter === "all" ? '#C6203F' : 'rgba(12, 12, 12, 0.05)',
                color: activeFilter === "all" ? '#ffffff' : '#111111',
                fontSize: '0.875rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              All Products
            </button>
            {categories.map((category) => (
              <button
                key={category.slug}
                onClick={() => setActiveFilter(category.slug)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: activeFilter === category.slug ? '#C6203F' : 'rgba(12, 12, 12, 0.05)',
                  color: activeFilter === category.slug ? '#ffffff' : '#111111',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="main-wrapper max-width-full">
        {filteredCategories.map((category: ApiProductCategory) => {
          const families = getFlatFamilies(category).filter((family) => family.models.length > 0);
          const familyIds = new Set(
            families.flatMap((family) => family.models.map((model) => model.product_id || model.slug))
          );
          const ungrouped = [
            ...(category.launched || []),
            ...(category.upcoming || []),
          ].filter(
            (product) =>
              product &&
              product.is_active !== false &&
              !familyIds.has(product.product_id) &&
              !familyIds.has(product.slug)
          );
          const total = getAllProductsFromNode(category).length;

          if (total === 0 && families.length === 0) return null;

          return (
            <section
              key={category.id}
              id={category.slug}
              className="padding-global"
              style={{
                paddingTop: "1.75rem",
                paddingBottom: "1.75rem",
                scrollMarginTop: "6rem",
              }}
            >
              <div className="container-large">
                <div style={{ marginBottom: "1.75rem", display: 'flex', alignItems: 'center', justifyContent: 'flex-start', textAlign: 'left', borderBottom: '1px solid rgba(0,0,0,0.08)', paddingBottom: '1rem' }}>
                  <h2 className="t-heading-3-md" style={{ margin: 0, textAlign: 'left' }}>
                    {category.name} <span style={{ color: "rgba(0,0,0,0.4)", fontWeight: 400 }}>({total})</span>
                  </h2>
                </div>

                {ungrouped.length > 0 && (
                  <div style={{ marginTop: 0, marginBottom: "2rem" }}>
                    <div className="products-grid">
                      {ungrouped.map((product, index) => (
                        <ProductTile
                          key={product.product_id || product.slug}
                          product={product}
                          index={index}
                          upcoming={isUpcoming(product, category.upcoming)}
                          familyName={category.name}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {families.map((family) => (
                  <div key={family.slug} id={family.slug} style={{ marginTop: "2rem", marginBottom: "2.75rem", scrollMarginTop: "6rem" }}>
                    <h3 className="t-heading-6-rg" style={{ margin: "0 0 1.25rem", color: "#111111", fontWeight: 600, fontSize: "1.5rem" }}>
                      {family.name}
                    </h3>
                    <div style={{ marginTop: 0, marginBottom: 0 }}>
                      <div className="products-grid">
                        {family.models.map((product, index) => (
                          <ProductTile
                            key={product.product_id || product.slug}
                            product={product}
                            index={index}
                            upcoming={false}
                            familyName={family.name}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        {filteredCategories.length === 0 && (
          <section className="padding-global padding-section-large">
            <div className="container-large">
              <p className="t-paragraph-2-rg" style={{ color: "rgba(0,0,0,0.5)" }}>
                No products available at the moment.
              </p>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
