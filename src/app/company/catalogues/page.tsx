import React from "react";
import { Metadata } from "next";
import CataloguesClient from "./CataloguesClient";

export const metadata: Metadata = {
  title: "Catalogues | Indication Instruments",
  description:
    "Browse and request our latest product catalogues. Explore our wide range of instruments, clusters, and precision solutions.",
};

export default function CataloguesPage() {
  return (
    <div style={{ backgroundColor: "#ffffff", color: "#111111", minHeight: "100vh" }}>
      <style>{`
        @media screen and (max-width: 991px) {
          .catalogues-hero-section {
            padding-top: 2.5rem !important;
          }
          .catalogues-hero-title {
            font-size: 2.25rem !important;
          }
          .catalogues-hero-br {
            display: none !important;
          }
        }
      `}</style>
      {/* 1. Hero Section */}
      <section
        className="catalogues-hero-section"
        style={{
          position: "relative",
          paddingTop: "3.5rem",
          paddingBottom: "2.5rem",
          backgroundColor: "#ffffff",
          borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "relative", zIndex: 10, width: "100%" }}>
          <div className="padding-global">
            <div
              className="container-large"
              style={{ maxWidth: "1280px", margin: "0 auto" }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "1.5rem",
                  maxWidth: "900px",
                }}
              >
                {/* Red Label Pill */}
                <div
                  className="label is-black"
                  style={{
                    backgroundColor: "#C6203F",
                    color: "#ffffff",
                    border: "none",
                    alignSelf: "flex-start",
                  }}
                >
                  <div className="icon-embed-custom w-embed">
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
                  <div className="t-label-1-rg text-weight-semibold">
                    CATALOGUES
                  </div>
                </div>

                <h1
                  data-reveal="true"
                  className="catalogues-hero-title"
                  style={{
                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                    fontWeight: 800,
                    lineHeight: 1.15,
                    letterSpacing: "-0.02em",
                    color: "#111111",
                    margin: 0,
                  }}
                >
                  Browse and request our <br className="catalogues-hero-br" />
                  <span style={{ color: "#C6203F" }}>latest product catalogues.</span>
                </h1>

                <p
                  data-reveal="true"
                  style={{
                    fontSize: "clamp(1.1rem, 1.35vw, 1.25rem)",
                    lineHeight: 1.65,
                    color: "rgba(17, 17, 17, 0.75)",
                    margin: 0,
                    maxWidth: "820px",
                    fontWeight: 400,
                  }}
                >
                  Explore our wide range of instruments, clusters, and precision solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Documents Grid Section */}
      <main className="relative z-10" style={{ padding: "2.5rem 0 5rem", backgroundColor: "#fbfcfd" }}>
        <div className="padding-global">
          <div
            className="container-large"
            style={{ maxWidth: "1280px", margin: "0 auto" }}
          >
            <div
              style={{
                marginBottom: "1.5rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              <h2
                style={{
                  fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                  fontWeight: 800,
                  color: "#111111",
                  margin: 0,
                  letterSpacing: "-0.02em",
                }}
              >
                Available Downloads
              </h2>
            </div>
            
            <CataloguesClient />

          </div>
        </div>
      </main>
    </div>
  );
}
