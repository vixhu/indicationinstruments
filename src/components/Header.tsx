"use client";

import React, { useState, useEffect, useMemo } from "react";
import MobileMenu from "./MobileMenu";
import { fetchProductsTree, ApiProductCategory, ApiProduct, getAllProductsFromNode, getFlatFamilies } from "@/lib/products";

const DEFAULT_PRODUCTS_TREE: ApiProductCategory[] = [
  {
    id: 4,
    name: "Digital Displays",
    slug: "digital-displays",
    children: [
      {
        id: 23,
        name: "Made in USA (with SDK)",
        slug: "made-in-usa-sdk",
        launched: [
          { product_id: 85, product_name: "C4.3", slug: "c43" },
          { product_id: 86, product_name: "M2.3", slug: "m23" },
          { product_id: 87, product_name: "N5T", slug: "n5t" },
          { product_id: 7, product_name: "R2s - 2\" Round Square LCD", slug: "r2s-2-round-square-lcd" },
          { product_id: 8, product_name: "R3s - 3\" Round With 2.8\" LCD", slug: "r3s-3-round-with-2-8-lcd" },
          { product_id: 9, product_name: "R3 - 3\" Round Touch", slug: "r3-3-round-touch" },
          { product_id: 10, product_name: "C3il / C3l", slug: "c3il-c3l" },
          { product_id: 11, product_name: "C3-3.5\" Color display", slug: "c3-3-5-color-display" },
          { product_id: 12, product_name: "C7-7\" Resistive Touch Display", slug: "c7-7-resistive-touch-display" },
          { product_id: 13, product_name: "T5 - 5\" PCAP Display", slug: "t5-5-pcap-display" },
          { product_id: 14, product_name: "T7i – 7″ PCAP Digital Display", slug: "t7i-7-pcap-display" },
          { product_id: 2, product_name: "D7", slug: "d7" },
        ],
        upcoming: [],
      },
      {
        id: 22,
        name: "Non-Touch Screen",
        slug: "non-touch-screen",
        launched: [],
        upcoming: [
          { product_id: 47, product_name: "L10 Display", slug: "l10-display-2" },
          { product_id: 49, product_name: "L5K Display", slug: "l5k-display" },
          { product_id: 46, product_name: "L5 Display", slug: "l5-display-2" },
          { product_id: 45, product_name: "N24", slug: "n24" },
          { product_id: 44, product_name: "N76", slug: "n76" },
          { product_id: 15, product_name: "N10.25 Display", slug: "n10-25-display" },
          { product_id: 20, product_name: "N54", slug: "n54" },
          { product_id: 33, product_name: "N12 Display", slug: "n12-display" },
        ],
      },
      {
        id: 21,
        name: "Touch Screen",
        slug: "touch-screen",
        launched: [],
        upcoming: [
          { product_id: 24, product_name: "N7T", slug: "n7t" },
        ],
      },
    ],
  },
  {
    id: 1,
    name: "Gauges",
    slug: "gauges",
    children: [
      {
        id: 5,
        name: "Electronic Gauges",
        slug: "electronic-gauges",
        launched: [
          { product_id: 42, product_name: "J1939 Gauges", slug: "j1939-gauges" },
          { product_id: 40, product_name: "Analog Clock", slug: "stepper-motor" },
          { product_id: 39, product_name: "Shut-off Gauge", slug: "shut-off-gauge" },
          { product_id: 75, product_name: "Speedometer", slug: "speedometer" },
          { product_id: 77, product_name: "Hour Meters", slug: "hour-meter" },
          { product_id: 78, product_name: "Digital Fuel/Hour Meter", slug: "fuel-cum-hourmeter" },
        ],
        upcoming: [
          { product_id: 74, product_name: "Tachometer", slug: "tachometer" },
        ],
      },
      {
        id: 6,
        name: "Mechanical Gauges",
        slug: "mechanical-gauges",
        launched: [
          { product_id: 41, product_name: "Mechanical Pressure Gauge", slug: "mechanical-pressure-gauge" },
          { product_id: 76, product_name: "Mechanical Temperature Gauge", slug: "mechanical-temperature-gauge" },
        ],
        upcoming: [],
      },
    ],
  },
  {
    id: 3,
    name: "Instrument Clusters",
    slug: "instrument-clusters",
    children: [
      {
        id: 17,
        name: "Agriculture Cluster",
        slug: "agriculture-cluster",
        launched: [
          { product_id: 28, product_name: "T2C Cluster", slug: "t2c-cluster" },
          { product_id: 32, product_name: "N3C", slug: "n3c" },
        ],
        upcoming: [],
      },
      {
        id: 18,
        name: "Commercial Vehicle Cluster",
        slug: "commercial-vehicle-cluster",
        launched: [
          { product_id: 48, product_name: "H6", slug: "h6-4" },
          { product_id: 3, product_name: "T3C", slug: "t3-1-6" },
        ],
        upcoming: [],
      },
      {
        id: 20,
        name: "EV Cluster",
        slug: "ev-cluster",
        launched: [
          { product_id: 89, product_name: "EH50", slug: "eh50" },
        ],
        upcoming: [],
      },
    ],
  },
  {
    id: 2,
    name: "Sensors & Switches",
    slug: "sensors-switches",
    children: [
      {
        id: 7,
        name: "Sensors",
        slug: "sensors",
        launched: [
          { product_id: 50, product_name: "Pressure Sensor", slug: "pressure-sensor" },
          { product_id: 51, product_name: "Temperature Sensor", slug: "temperature-sensor" },
          { product_id: 52, product_name: "Speed Sensor", slug: "speed-sensor" },
          { product_id: 53, product_name: "Fuel Level Sensor", slug: "fuel-level-sensor" },
        ],
        upcoming: [],
      },
      {
        id: 8,
        name: "Switches",
        slug: "switches",
        launched: [
          { product_id: 54, product_name: "Pressure Switch", slug: "pressure-switch" },
          { product_id: 55, product_name: "Temperature Switch", slug: "temperature-switch" },
        ],
        upcoming: [],
      },
    ],
  },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [productsTree, setProductsTree] = useState<ApiProductCategory[]>(DEFAULT_PRODUCTS_TREE);
  const [activeCategorySlug, setActiveCategorySlug] = useState<string>("digital-displays");
  const [activeFamilySlug, setActiveFamilySlug] = useState<string>("all");

  useEffect(() => {
    fetchProductsTree().then((data) => {
      if (data && data.length > 0) {
        setProductsTree(data);
      }
    });
  }, []);

  const activeCategory = useMemo(() => {
    return productsTree.find((c) => c.slug === activeCategorySlug) || productsTree[0] || DEFAULT_PRODUCTS_TREE[0];
  }, [productsTree, activeCategorySlug]);

  const families = useMemo(() => {
    if (!activeCategory) return [];
    return getFlatFamilies(activeCategory);
  }, [activeCategory]);

  const activeFamilyObj = useMemo(() => {
    if (activeFamilySlug === "all") return null;
    return families.find((f) => f.slug === activeFamilySlug) || null;
  }, [families, activeFamilySlug]);

  const displayedModels = useMemo(() => {
    if (activeFamilyObj) {
      return activeFamilyObj.models;
    }
    return activeCategory ? getAllProductsFromNode(activeCategory) : [];
  }, [activeCategory, activeFamilyObj]);

  const displayedModelsTotal = useMemo(() => {
    return activeCategory ? getAllProductsFromNode(activeCategory).length : 0;
  }, [activeCategory]);

  return (
    <>
      <div className="navbar14_mobile-spacer" aria-hidden="true" />
      <div
          data-animation="default"
          data-reveal-group
          className="navbar14_component w-nav"
          style={{
            backgroundColor: "#ffffff",
            margin: 0,
            width: "100%",
            boxSizing: "border-box",
            color: "#111111",
            borderBottom: "1px solid rgba(0,0,0,0.05)",
            boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
            zIndex: 99999,
          }}
          data-easing2="ease"
          data-easing="ease"
          data-collapse="medium"
          
          role="banner"
          data-duration={400}
          data-distance="-2em"
        >
          <style dangerouslySetInnerHTML={{ __html: `
            .navbar14_dropdown-link {
              background-color: rgba(0, 0, 0, 0.08) !important;
            }
            .navbar14_dropdown-link:hover {
              background-color: #C6203F !important;
            }
            .navbar14_dropdown-list.w--open a span {
              color: #111111 !important;
            }
            .navbar14_dropdown-link:hover span {
              color: #111111 !important;
            }
            .navbar14_mobile-spacer {
              display: none;
            }
            @media (max-width: 991px) {
              .navbar14_mobile-spacer {
                display: block;
                height: 88px;
              }
              .navbar14_component {
                position: fixed !important;
                top: 0 !important;
                left: 0 !important;
                right: 0 !important;
                width: 100% !important;
                z-index: 99999 !important;
              }
              .navbar14_container {
                justify-content: flex-end !important;
                min-height: 88px !important;
                position: static !important;
              }
              .navbar14_logo-link,
              .navbar14_logo-link.w-nav-brand {
                position: absolute !important;
                left: 50% !important;
                top: 50% !important;
                transform: translate(-50%, -50%) !important;
                margin: 0 !important;
                padding: 0 !important;
                float: none !important;
              }
              .navbar14_logo {
                display: block !important;
                margin: 0 auto !important;
                width: auto !important;
                height: 56px !important;
                max-height: 56px !important;
                max-width: none !important;
              }
              .navbar14_button-wrapper {
                display: none !important;
              }
              .navbar14_menu.w-nav-menu,
              .w-nav-overlay {
                display: none !important;
                visibility: hidden !important;
              }
              .navbar14_menu-button {
                position: absolute !important;
                right: 1.25rem !important;
                top: 50% !important;
                transform: translateY(-50%) !important;
                padding: 0 !important;
                width: 28px !important;
                height: 20px !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                background: transparent !important;
                color: #111111 !important;
                cursor: pointer !important;
                z-index: 10 !important;
              }
              .navbar14_menu-button.w--open {
                background: transparent !important;
                color: #111111 !important;
              }
              .nav-menu-toggle {
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                width: 22px;
                height: 14px;
              }
              .nav-menu-toggle span {
                display: block;
                width: 100%;
                height: 1.5px;
                background: #111111;
              }
            }
          `}} />
          <div
            className="navbar14_container relative"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
              paddingLeft: "2rem",
              paddingRight: "2rem",
            }}
          >
            <a
              href="/"
              aria-current="page"
              className="navbar14_logo-link w-nav-brand w--current"
            >
              <img
                src="/assets/indication/logo.png"
                loading="lazy"
                alt="Indication Instruments Logo"
                className="navbar14_logo"
                style={{
                  width: "auto",
                  height: "56px",
                  maxHeight: "56px",
                  objectFit: "contain",
                }}
              />
            </a>
            <nav
              role="navigation"
              id="w-node-_2564de9d-aa3b-bdce-121f-50b4dfb33913-dfb3390f"
              className="navbar14_menu w-nav-menu"
            >
              <div className="navbar14_menu-link-wrapper">
                <div
                  className="navbar14_menu-links max-lg:hidden"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.5rem",
                  }}
                >
                  <a
                    href="/"
                    className="navbar14_link w-nav-link"
                    style={{
                      color: "#111111",
                      fontWeight: 500,
                      textDecoration: "none",
                    }}
                  >
                    Home
                  </a>
                  <div
                    data-delay={0}
                    data-hover="false"
                    className="navbar14_menu-dropdown w-dropdown"
                  >
                    {" "}
                    <div className="navbar14_dropdown-toggle w-dropdown-toggle" style={{ color: "#111111" }}>
                      {" "}
                      <div>Products</div>{" "}
                      <div className="dropdown-chevron is-nav w-embed">
                        {" "}
                        <svg
                          width={7}
                          height={4}
                          viewBox="0 0 7 4"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          {" "}
                          <path
                            d="M3.49611 4L0.496094 -4.76995e-08L6.49609 4.76837e-07L3.49611 4Z"
                            fill="currentColor"
                          />{" "}
                        </svg>{" "}
                      </div>{" "}
                    </div>{" "}
                    <nav
                      className="navbar14_dropdown-list w-dropdown-list"
                      style={{
                        width: "920px",
                        padding: "1.5rem",
                        backgroundColor: "#ffffff",
                        color: "#111111",
                        borderRadius: "14px",
                        border: "1px solid rgba(0,0,0,0.08)",
                        boxShadow: "0 16px 48px rgba(0,0,0,0.14)",
                        zIndex: 999999,
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        marginTop: "0.5rem",
                      }}
                    >
                      <div style={{ display: "flex", gap: "1.5rem" }}>
                        {/* Column 1: Products */}
                        <div style={{ width: "190px", flexShrink: 0 }}>
                          <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(0,0,0,0.4)", marginBottom: "0.75rem" }}>
                            Products
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                            {productsTree.map((cat) => {
                              const isActive = cat.slug === activeCategory.slug;
                              return (
                                <a
                                  key={cat.slug}
                                  href={`/products/${cat.slug}`}
                                  onMouseEnter={() => {
                                    setActiveCategorySlug(cat.slug);
                                    setActiveFamilySlug("all");
                                  }}
                                  className="navbar14_dropdown-link w-dropdown-link"
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    gap: "0.5rem",
                                    padding: "0.45rem 0.65rem",
                                    borderRadius: "6px",
                                    backgroundColor: isActive ? "rgba(198, 32, 63, 0.08)" : "transparent",
                                    color: isActive ? "#C6203F" : "#111111",
                                    textDecoration: "none",
                                  }}
                                >
                                  <span style={{ fontWeight: isActive ? 700 : 600, color: isActive ? "#C6203F" : "#111111", fontSize: "13px" }}>
                                    {cat.name}
                                  </span>
                                  <span style={{ color: isActive ? "#C6203F" : "rgba(0,0,0,0.3)", fontSize: "12px", flexShrink: 0 }}>›</span>
                                </a>
                              );
                            })}
                          </div>
                          <div style={{ marginTop: "1rem", paddingTop: "0.75rem", borderTop: "1px solid rgba(0,0,0,0.08)" }}>
                            <a
                              href="/products"
                              className="navbar14_dropdown-link w-dropdown-link"
                              style={{ fontSize: "11px", fontWeight: 700, color: "#C6203F", letterSpacing: "0.05em", display: "flex", alignItems: "center", gap: "0.3rem", padding: "0.25rem 0.65rem" }}
                            >
                              BROWSE ALL PRODUCTS →
                            </a>
                          </div>
                        </div>

                        {/* Divider */}
                        <div style={{ width: "1px", backgroundColor: "rgba(0,0,0,0.08)", flexShrink: 0 }} />

                        {/* Column 2: Families */}
                        <div style={{ width: "210px", flexShrink: 0 }}>
                          <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(0,0,0,0.4)", marginBottom: "0.75rem" }}>
                            Families
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                            {/* "All" Option */}
                            <a
                              href={`/products/${activeCategory.slug}`}
                              onMouseEnter={() => setActiveFamilySlug("all")}
                              className="navbar14_dropdown-link w-dropdown-link"
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "0.5rem",
                                padding: "0.45rem 0.65rem",
                                borderRadius: "6px",
                                backgroundColor: activeFamilySlug === "all" ? "rgba(198, 32, 63, 0.08)" : "transparent",
                                color: activeFamilySlug === "all" ? "#C6203F" : "#111111",
                                textDecoration: "none",
                              }}
                            >
                              <div style={{ display: "flex", flexDirection: "column", gap: "0.1rem" }}>
                                <span style={{ fontWeight: activeFamilySlug === "all" ? 700 : 600, color: activeFamilySlug === "all" ? "#C6203F" : "#111111", fontSize: "13px" }}>
                                  All
                                </span>
                                <span style={{ fontSize: "11px", color: activeFamilySlug === "all" ? "#C6203F" : "rgba(0,0,0,0.5)" }}>
                                  {displayedModelsTotal} models
                                </span>
                              </div>
                              <span style={{ color: activeFamilySlug === "all" ? "#C6203F" : "rgba(0,0,0,0.3)", fontSize: "12px", flexShrink: 0 }}>›</span>
                            </a>

                            {/* Subcategory Options */}
                            {families.map((fam) => {
                              const isFamActive = activeFamilySlug === fam.slug;
                              const totalSubModels = fam.models.length;
                              return (
                                <a
                                  key={fam.slug}
                                  href={`/products/${activeCategory.slug}/${fam.slug}`}
                                  onMouseEnter={() => setActiveFamilySlug(fam.slug)}
                                  className="navbar14_dropdown-link w-dropdown-link"
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    gap: "0.5rem",
                                    padding: "0.45rem 0.65rem",
                                    borderRadius: "6px",
                                    backgroundColor: isFamActive ? "rgba(198, 32, 63, 0.08)" : "transparent",
                                    color: isFamActive ? "#C6203F" : "#111111",
                                    textDecoration: "none",
                                  }}
                                >
                                  <div style={{ display: "flex", flexDirection: "column", gap: "0.1rem" }}>
                                    <span style={{ fontWeight: isFamActive ? 700 : 600, color: isFamActive ? "#C6203F" : "#111111", fontSize: "13px" }}>
                                      {fam.name}
                                    </span>
                                    <span style={{ fontSize: "11px", color: isFamActive ? "#C6203F" : "rgba(0,0,0,0.5)" }}>
                                      {totalSubModels} {totalSubModels === 1 ? "model" : "models"}
                                    </span>
                                  </div>
                                  <span style={{ color: isFamActive ? "#C6203F" : "rgba(0,0,0,0.3)", fontSize: "12px", flexShrink: 0 }}>›</span>
                                </a>
                              );
                            })}
                          </div>
                        </div>

                        {/* Divider */}
                        <div style={{ width: "1px", backgroundColor: "rgba(0,0,0,0.08)", flexShrink: 0 }} />

                        {/* Column 3: Models */}
                        <div style={{ flex: 1, minWidth: "300px" }}>
                          <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(0,0,0,0.4)", marginBottom: "0.75rem" }}>
                            Models &nbsp;·&nbsp; <span style={{ color: "#C6203F" }}>{activeFamilyObj ? activeFamilyObj.name : `All ${activeCategory.name}`}</span>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.4rem 1.25rem", maxHeight: "320px", overflowY: "auto" }}>
                            {displayedModels.map((model) => (
                              <a
                                key={model.product_id || model.slug}
                                href={`/products/${model.slug}`}
                                className="navbar14_dropdown-link w-dropdown-link"
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  gap: "0.3rem",
                                  padding: "0.35rem 0.5rem",
                                  borderRadius: "4px",
                                  color: "#111111",
                                  textDecoration: "none",
                                }}
                              >
                                <span style={{ fontWeight: 600, color: "#111111", fontSize: "12px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                  {model.product_name}
                                </span>
                                <span style={{ color: "rgba(0,0,0,0.3)", fontSize: "11px", flexShrink: 0 }}>›</span>
                              </a>
                            ))}
                            {displayedModels.length === 0 && (
                              <div style={{ color: "rgba(0,0,0,0.4)", fontSize: "12px", padding: "0.5rem" }}>
                                No models listed in this family.
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </nav>{" "}
                  </div>{" "}

                  <div
                    data-delay={0}
                    data-hover="false"
                    className="navbar14_menu-dropdown w-dropdown"
                  >
                    {" "}
                    <div className="navbar14_dropdown-toggle w-dropdown-toggle" style={{ color: "#111111" }}>
                      {" "}
                      <div>Company</div>{" "}
                      <div className="dropdown-chevron is-nav w-embed">
                        {" "}
                        <svg
                          width={7}
                          height={4}
                          viewBox="0 0 7 4"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          {" "}
                          <path
                            d="M3.49611 4L0.496094 -4.76995e-08L6.49609 4.76837e-07L3.49611 4Z"
                            fill="currentColor"
                          />{" "}
                        </svg>{" "}
                      </div>{" "}
                    </div>{" "}
                    <nav
                      className="navbar14_dropdown-list w-dropdown-list"
                      style={{
                        width: "320px",
                        padding: "1.5rem",
                        backgroundColor: "#ffffff",
                        color: "#111111",
                        borderRadius: "14px",
                        border: "1px solid rgba(0,0,0,0.08)",
                        boxShadow: "0 16px 48px rgba(0,0,0,0.14)",
                      }}
                    >
                      {" "}
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "0.5rem",
                          alignItems: "flex-start",
                          textAlign: "left"
                        }}
                      >
                        {" "}
                        <a
                          href="/company-profile"
                          className="navbar14_dropdown-link w-dropdown-link"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.2rem",
                          }}
                        >
                          {" "}
                          <span
                            style={{ fontWeight: "bold", color: "#111111" }}
                          >
                            Company Profile
                          </span>{" "}
                          <span style={{ fontSize: "12px", opacity: 0.6 }}>
                            Our story since 1976
                          </span>{" "}
                        </a>{" "}
                        <a
                          href="/company/markets"
                          className="navbar14_dropdown-link w-dropdown-link"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.2rem",
                          }}
                        >
                          {" "}
                          <span
                            style={{ fontWeight: "bold", color: "#111111" }}
                          >
                            Our Markets
                          </span>{" "}
                          <span style={{ fontSize: "12px", opacity: 0.6 }}>
                            Global footprint
                          </span>{" "}
                        </a>{" "}
                        <a
                          href="/quality"
                          className="navbar14_dropdown-link w-dropdown-link"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.2rem",
                          }}
                        >
                          {" "}
                          <span
                            style={{ fontWeight: "bold", color: "#111111" }}
                          >
                            Quality &amp; Certifications
                          </span>{" "}
                          <span style={{ fontSize: "12px", opacity: 0.6 }}>
                            IATF 16949 - ISO 14001
                          </span>{" "}
                        </a>{" "}
                        <a
                          href="/catalogues"
                          className="navbar14_dropdown-link w-dropdown-link"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.2rem",
                          }}
                        >
                          {" "}
                          <span
                            style={{ fontWeight: "bold", color: "#111111" }}
                          >
                            Catalogues
                          </span>{" "}
                          <span style={{ fontSize: "12px", opacity: 0.6 }}>
                            Product catalogs and brochures
                          </span>{" "}
                        </a>{" "}
                        <a
                          href="/careers"
                          className="navbar14_dropdown-link w-dropdown-link"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.2rem",
                          }}
                        >
                          {" "}
                          <span
                            style={{ fontWeight: "bold", color: "#111111" }}
                          >
                            Careers
                          </span>{" "}
                          <span style={{ fontSize: "12px", opacity: 0.6 }}>
                            Open roles
                          </span>{" "}
                        </a>{" "}
                        <a
                          href="/blog"
                          className="navbar14_dropdown-link w-dropdown-link"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.2rem",
                          }}
                        >
                          {" "}
                          <span
                            style={{ fontWeight: "bold", color: "#111111" }}
                          >
                            Blogs
                          </span>{" "}
                          <span style={{ fontSize: "12px", opacity: 0.6 }}>
                            Latest news and insights
                          </span>{" "}
                        </a>{" "}
                        <a
                          href="/annual-returns"
                          className="navbar14_dropdown-link w-dropdown-link"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.2rem",
                          }}
                        >
                          {" "}
                          <span
                            style={{ fontWeight: "bold", color: "#111111" }}
                          >
                            Annual Returns
                          </span>{" "}
                          <span style={{ fontSize: "12px", opacity: 0.6 }}>
                            Financial reports
                          </span>{" "}
                        </a>{" "}
                      </div>
                    </nav>{" "}
                  </div>{" "}
                  <a href="/technology" className="navbar14_link w-nav-link" style={{ color: "#111111" }}>
                    Technology
                  </a>
                  <a href="/contact" className="navbar14_link w-nav-link" style={{ color: "#111111" }}>
                    Contact Us
                  </a>
                </div>
              </div>
            </nav>
            <div
              className="navbar14_button-wrapper hide-tablet"
              style={{ display: "flex", alignItems: "center" }}
            >
              <img
                src="/assets/indication/veethree-logo.png"
                alt="Veethree Logo"
                style={{
                  maxHeight: "28px",
                  width: "auto",
                  objectFit: "contain",
                }}
              />
            </div>
            <div
              className="navbar14_menu-button"
              role="button"
              tabIndex={0}
              aria-label="Open menu"
              onClick={() => setIsMobileMenuOpen(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setIsMobileMenuOpen(true);
              }}
            >
              <div className="nav-menu-toggle" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  );
}
