"use client";

import React, { useState, useEffect } from "react";
import { ApiProductCategory, ApiProduct, getFlatFamilies, getAllProductsFromNode } from "@/lib/products";

interface ProductsFilterClientProps {
  categories: ApiProductCategory[];
  hideCategoryHeading?: boolean;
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
      <div style={{ position: 'relative', width: '100%', paddingTop: '75%', backgroundColor: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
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

function MobileAccordion({ 
  title, 
  count, 
  children, 
  isMainHeading = false,
  isLast = false,
  id 
}: { 
  title: string, 
  count?: number, 
  children: React.ReactNode, 
  isMainHeading?: boolean,
  isLast?: boolean,
  id?: string 
}) {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    let initialized = false;
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) {
        setIsOpen(true);
      } else if (!initialized) {
        setIsOpen(isMainHeading);
        initialized = true;
      }
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [isMainHeading]);

  return (
    <div id={id} style={{ 
      marginTop: isMainHeading ? 0 : "2rem", 
      marginBottom: isMainHeading ? 0 : "2.75rem", 
      scrollMarginTop: "6rem" 
    }}>
      <div 
        onClick={() => isMobile && setIsOpen(!isOpen)}
        style={{ 
          marginBottom: isOpen ? (isMainHeading ? "1.75rem" : "1.25rem") : "0", 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          borderBottom: isMainHeading ? '1px solid rgba(0,0,0,0.08)' : 'none', 
          paddingBottom: isMainHeading ? '1rem' : '0',
          cursor: isMobile ? 'pointer' : 'default'
        }}
      >
        {isMainHeading ? (
          <h2 className="t-heading-3-md" style={{ margin: 0, textAlign: 'left', fontSize: '2.25rem', fontWeight: 600, color: '#111111' }}>
            {title} {count !== undefined && <span style={{ color: "rgba(0,0,0,0.4)", fontWeight: 400 }}>({count})</span>}
          </h2>
        ) : (
          <h3 className="t-heading-6-rg" style={{ margin: 0, color: "#111111", fontWeight: 600, fontSize: "1.25rem" }}>
            {title}
          </h3>
        )}
        
        {isMobile && (
          <div style={{ color: '#C6203F', fontSize: '2rem', lineHeight: 1, fontWeight: 300, paddingLeft: '1rem' }}>
            {isOpen ? '−' : '+'}
          </div>
        )}
      </div>

      <div style={{ display: isOpen ? 'block' : 'none' }}>
        {children}
      </div>
    </div>
  );
}

export default function ProductsFilterClient({ categories, hideCategoryHeading = false }: ProductsFilterClientProps) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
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
      `}} />
      <main className="main-wrapper max-width-full">
        {[...categories].sort((a, b) => a.name.localeCompare(b.name)).map((category: ApiProductCategory, categoryIndex: number) => {
          const families = getFlatFamilies(category)
            .filter((family) => family.models.length > 0)
            .sort((a, b) => a.name.localeCompare(b.name));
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
          ).sort((a, b) => a.product_name.localeCompare(b.product_name));
          const total = getAllProductsFromNode(category).length;

          if (total === 0 && families.length === 0) return null;

          return (
            <section
              key={category.id}
              className="padding-global"
              style={{
                paddingTop: hideCategoryHeading ? "4rem" : "1.75rem",
                paddingBottom: "4rem"
              }}
            >
              <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
                {hideCategoryHeading ? (
                  <>
                    {ungrouped.length > 0 && (
                      <div style={{ marginTop: "2rem", marginBottom: "2rem" }}>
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

                    {families.map((family, familyIndex) => (
                      <div key={family.slug} style={{ marginTop: familyIndex === 0 && ungrouped.length === 0 ? "0" : "3.5rem" }}>
                        <MobileAccordion id={family.slug} title={family.name} isMainHeading={true} isLast={familyIndex === families.length - 1}>
                          <div style={{ marginTop: 0, marginBottom: 0 }}>
                            <div className="products-grid">
                              {[...family.models].sort((a, b) => a.product_name.localeCompare(b.product_name)).map((product, index) => (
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
                        </MobileAccordion>
                      </div>
                    ))}
                  </>
                ) : (
                  <MobileAccordion id={category.slug} title={category.name} count={total} isMainHeading={true} isLast={categoryIndex === categories.length - 1}>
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
                      <MobileAccordion key={family.slug} id={family.slug} title={family.name}>
                        <div style={{ marginTop: 0, marginBottom: 0 }}>
                          <div className="products-grid">
                            {[...family.models].sort((a, b) => a.product_name.localeCompare(b.product_name)).map((product, index) => (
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
                      </MobileAccordion>
                    ))}
                  </MobileAccordion>
                )}
              </div>
            </section>
          );
        })}

        {categories.length === 0 && (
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
