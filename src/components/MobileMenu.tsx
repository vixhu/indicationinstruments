"use client";

import React, { useEffect, useState } from "react";
import { fetchProductsTree, ApiProductCategory } from "@/lib/products";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const DEFAULT_PRODUCT_LINKS = [
  { label: "Digital Displays", href: "/products/digital-displays" },
  { label: "Gauges", href: "/products/gauges" },
  { label: "Instrument Clusters", href: "/products/instrument-clusters" },
  { label: "Sensors & Switches", href: "/products/sensors-switches" },
];

const companyLinks = [
  { label: "Company Profile", href: "/company-profile", note: "Our story since 1976" },
  { label: "Our Markets", href: "/company/markets", note: "Global footprint" },
  { label: "Quality & Certifications", href: "/quality", note: "IATF 16949 - ISO 14001" },
  { label: "Catalogues", href: "/catalogues", note: "Product catalogs and brochures" },
  { label: "Careers", href: "/careers", note: "Open roles" },
  { label: "Blogs", href: "/blog", note: "Latest news and insights" },
  { label: "Annual Returns", href: "/annual-returns", note: "Financial reports" },
];

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [productLinks, setProductLinks] = useState(DEFAULT_PRODUCT_LINKS);

  useEffect(() => {
    fetchProductsTree().then((data) => {
      if (data && data.length > 0) {
        setProductLinks(
          data.map((cat) => ({
            label: cat.name,
            href: `/products/${cat.slug}`,
          }))
        );
      }
    });
  }, []);
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const linkStyle: React.CSSProperties = {
    color: "#111111",
    fontSize: "15px",
    fontWeight: 500,
    textDecoration: "none",
    padding: "0.85rem 0",
    display: "block",
  };

  const headingStyle: React.CSSProperties = {
    color: "#111111",
    fontSize: "15px",
    fontWeight: 600,
    padding: "0.85rem 0 0.35rem",
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "#ffffff",
        zIndex: 1000000,
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        color: "#111111",
      }}
    >
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          minHeight: "88px",
          padding: "0 1.25rem",
          borderBottom: "1px solid rgba(0,0,0,0.08)",
          flexShrink: 0,
        }}
      >
        <img
          src="/assets/indication/logo.png"
          alt="Indication Instruments Logo"
          style={{
            width: "auto",
            height: "56px",
            maxHeight: "56px",
            objectFit: "contain",
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          style={{
            background: "none",
            border: "none",
            width: 28,
            height: 28,
            padding: 0,
            cursor: "pointer",
            color: "#111111",
            fontSize: 28,
            lineHeight: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ×
        </button>
      </div>

      <nav style={{ padding: "0.5rem 1.5rem 2rem", flex: 1 }}>
        <a href="/" onClick={onClose} style={linkStyle}>
          Home
        </a>

        <div style={{ borderTop: "1px solid #eee" }}>
          <div style={headingStyle}>Products</div>
          <div style={{ display: "flex", flexDirection: "column", padding: "0 0 0.75rem 0.75rem" }}>
            {productLinks.map((item) => (
              <a key={item.href} href={item.href} onClick={onClose} style={{ ...linkStyle, fontWeight: 400, fontSize: 14, padding: "0.55rem 0" }}>
                {item.label}
              </a>
            ))}
            <a
              href="/products"
              onClick={onClose}
              style={{ ...linkStyle, color: "#C6203F", fontWeight: 700, fontSize: 12, letterSpacing: "0.04em", padding: "0.75rem 0 0.25rem" }}
            >
              BROWSE ALL PRODUCTS →
            </a>
          </div>
        </div>

        <div style={{ borderTop: "1px solid #eee" }}>
          <div style={headingStyle}>Company</div>
          <div style={{ display: "flex", flexDirection: "column", padding: "0 0 0.75rem 0.75rem" }}>
            {companyLinks.map((item) => (
              <a key={item.href} href={item.href} onClick={onClose} style={{ ...linkStyle, fontWeight: 400, padding: "0.65rem 0" }}>
                <span style={{ display: "block" }}>{item.label}</span>
                <span style={{ display: "block", fontSize: 12, color: "#666", marginTop: 2 }}>{item.note}</span>
              </a>
            ))}
          </div>
        </div>

        <div style={{ borderTop: "1px solid #eee", borderBottom: "1px solid #eee" }}>
          <a href="/technology" onClick={onClose} style={linkStyle}>
            Technology
          </a>
        </div>

        <a
          href="/lets-talk"
          onClick={onClose}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "2rem",
            padding: "0.85rem 1rem",
            border: "1px solid #ddd",
            color: "#111111",
            textDecoration: "none",
            fontSize: 14,
            fontWeight: 500,
          }}
        >
          Talk to our team
          <span>→</span>
        </a>
      </nav>
    </div>
  );
}
