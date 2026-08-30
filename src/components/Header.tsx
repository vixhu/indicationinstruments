"use client";

import React, { useState } from "react";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
                        <div style={{ width: "180px", flexShrink: 0 }}>
                          <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(0,0,0,0.4)", marginBottom: "0.75rem" }}>
                            Products
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                            {[
                              { label: "Digital Displays", href: "/products/digital-displays" },
                              { label: "Gauges", href: "/products/gauges" },
                              { label: "Instrument Clusters", href: "/products/instrument-clusters" },
                              { label: "Sensors & Switches", href: "/products/sensors-switches" },
                            ].map((p) => (
                              <a key={p.label} href={p.href} className="navbar14_dropdown-link w-dropdown-link"
                                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", color: "#111111" }}>
                                <span style={{ fontWeight: "bold", color: "#111111" }}>{p.label}</span>
                                <span style={{ color: "rgba(0,0,0,0.3)", fontSize: "12px", flexShrink: 0 }}>›</span>
                              </a>
                            ))}
                          </div>
                          <div style={{ marginTop: "1rem", paddingTop: "0.75rem", borderTop: "1px solid rgba(0,0,0,0.08)" }}>
                            <a href="/products" className="navbar14_dropdown-link w-dropdown-link"
                              style={{ fontSize: "11px", fontWeight: 700, color: "#C6203F", letterSpacing: "0.05em", display: "flex", alignItems: "center", gap: "0.3rem", padding: "0.25rem 0" }}>
                              BROWSE ALL PRODUCTS →
                            </a>
                          </div>
                        </div>
                        {/* Divider */}
                        <div style={{ width: "1px", backgroundColor: "rgba(0,0,0,0.08)", flexShrink: 0 }} />
                        {/* Column 2: Families */}
                        <div style={{ width: "200px", flexShrink: 0 }}>
                          <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(0,0,0,0.4)", marginBottom: "0.75rem" }}>
                            Families
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                            {[
                              { label: "All", count: "21 models", href: "/products/digital-displays" },
                              { label: "Made in USA (with SDK)", count: "8 models", href: "/products/digital-displays/made-in-usa" },
                              { label: "Non-Touch Screen", count: "8 models", href: "/products/digital-displays/non-touch" },
                              { label: "Touch Screen", count: "1 model", href: "/products/digital-displays/touch-screen" },
                            ].map((f) => (
                              <a key={f.label} href={f.href} className="navbar14_dropdown-link w-dropdown-link"
                                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", color: "#111111" }}>
                                <div style={{ display: "flex", flexDirection: "column", gap: "0.1rem" }}>
                                  <span style={{ fontWeight: "bold", color: "#111111" }}>{f.label}</span>
                                  <span style={{ fontSize: "12px", color: "rgba(0,0,0,0.5)" }}>{f.count}</span>
                                </div>
                                <span style={{ color: "rgba(0,0,0,0.3)", fontSize: "12px", flexShrink: 0 }}>›</span>
                              </a>
                            ))}
                          </div>
                        </div>
                        {/* Divider */}
                        <div style={{ width: "1px", backgroundColor: "rgba(0,0,0,0.08)", flexShrink: 0 }} />
                        {/* Column 3: Models */}
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(0,0,0,0.4)", marginBottom: "0.75rem" }}>
                            Models &nbsp;·&nbsp; <span style={{ color: "#C6203F" }}>Made in USA (with SDK)</span>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem 1.5rem" }}>
                            {[
                              "C3 - 3.5\" Color display", "C3t / C3I",
                              "C4.3", "CT - 7\" Resistive Touch",
                              "D7", "M2.3",
                              "NST", "R2s - 2\" Round LCD",
                              "R3 - 3\" Round Touch", "R3s - 2\" Round 2.8\" LCD",
                              "T5 - 5\" PCAP Display", "T71 - 7\" PCAP Digital",
                            ].map((model) => (
                              <a key={model} href="/products/digital-displays/made-in-usa" className="navbar14_dropdown-link w-dropdown-link"
                                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.3rem", color: "#111111" }}>
                                <span style={{ fontWeight: "bold", color: "#111111", fontSize: "12px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{model}</span>
                                <span style={{ color: "rgba(0,0,0,0.3)", fontSize: "11px", flexShrink: 0 }}>›</span>
                              </a>
                            ))}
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
