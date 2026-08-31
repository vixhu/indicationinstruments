import React from "react";
import { Metadata } from "next";
import BackgroundRippleEffect from "@/components/ui/background-ripple-effect";

export const metadata: Metadata = {
  title: "Annual Returns | Indication Instruments",
  description:
    "View and download our latest annual returns and financial documents.",
};

function TechnicalCorners() {
  return (
    <div className="corners is-number pointer-events-none">
      <div className="corner is-top-left w-embed">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={10}
          height={10}
          viewBox="0 0 10 10"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10.5 1H3C1.89543 1 1 1.89543 1 3V10.5"
            stroke="currentColor"
          />
        </svg>
      </div>
      <div className="corner is-top-right w-embed">
        <svg
          width={11}
          height={11}
          viewBox="0 0 11 11"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0.5 1H8C9.10457 1 10 1.89543 10 3V10.5"
            stroke="currentColor"
          />
        </svg>
      </div>
      <div className="corner is-bottom-left w-embed">
        <svg
          width={11}
          height={11}
          viewBox="0 0 11 11"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10.5 10H3C1.89543 10 1 9.10457 1 8V0.5"
            stroke="currentColor"
          />
        </svg>
      </div>
      <div className="corner is-bottom-right w-embed">
        <svg
          width={11}
          height={11}
          viewBox="0 0 11 11"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0.5 10H8C9.10457 10 10 9.10457 10 8V0.5"
            stroke="currentColor"
          />
        </svg>
      </div>
    </div>
  );
}

const returnsData = [
  {
    year: "FY 2022-23",
    title: "Annual Return FY 2022-23",
    documentName: "Annual_Return_MGT-7_FY_2022_23.pdf",
    formType: "Form MGT-7",
    fileSize: "PDF Document",
    dateAdded: "Financial Year 2022 - 2023",
    downloadUrl:
      "https://res.cloudinary.com/yauzjzmu/image/upload/v1782353438/annual-returns/Annual_Return_MGT-7_FY_2022_23_c5b5bbd1.pdf",
  },
];

export default function AnnualReturnsPage() {
  return (
    <div style={{ backgroundColor: "#ffffff", color: "#111111", minHeight: "100vh" }}>
      <style>{`
        @media screen and (max-width: 991px) {
          .returns-hero-section {
            padding-top: 2.5rem !important;
          }
        }
      `}</style>
      {/* 1. Hero Section */}
      <section
        className="returns-hero-section"
        style={{
          position: "relative",
          paddingTop: "6.5rem",
          paddingBottom: "2.5rem",
          backgroundColor: "#ffffff",
          borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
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
                  pointerEvents: "auto",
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
                    ANNUAL RETURNS
                  </div>
                </div>

                <h1 data-reveal="true" className="t-heading-1-md" style={{ margin: 0 }}>
                  Annual Returns for <br />
                  <span className="text-brand-red whitespace-nowrap">Transparency & Compliance.</span>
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
                  View and download our latest annual returns and financial documents.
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

            {/* Document Card Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
                gap: "1.75rem",
                maxWidth: "1000px",
              }}
            >
              {returnsData.map((doc) => (
                <div
                  key={doc.year}
                  style={{
                    position: "relative",
                    background: "#ffffff",
                    border: "1px solid rgba(0, 0, 0, 0.12)",
                    borderRadius: "12px",
                    padding: "2.25rem 2rem",
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.04)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "1.75rem",
                    transition: "all 0.3s ease",
                  }}
                  className="group hover:border-[#C6203F]/40 hover:shadow-xl"
                >
                  <TechnicalCorners />

                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {/* Top PDF Icon and Tag */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div
                        style={{
                          width: "48px",
                          height: "48px",
                          borderRadius: "10px",
                          backgroundColor: "rgba(198, 32, 63, 0.08)",
                          color: "#C6203F",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                          <polyline points="14 2 14 8 20 8" />
                          <path d="M12 18v-6" />
                          <path d="m9 15 3 3 3-3" />
                        </svg>
                      </div>

                      <span
                        style={{
                          fontSize: "0.78rem",
                          fontWeight: 700,
                          color: "#C6203F",
                          backgroundColor: "rgba(198, 32, 63, 0.08)",
                          padding: "0.3rem 0.75rem",
                          borderRadius: "20px",
                          fontFamily: "var(--font-sans, sans-serif)",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {doc.year}
                      </span>
                    </div>

                    {/* Document Title and Meta */}
                    <div>
                      <h3
                        style={{
                          fontSize: "1.35rem",
                          fontWeight: 700,
                          color: "#111111",
                          margin: "0 0 0.5rem 0",
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {doc.title}
                      </h3>
                      <p
                        style={{
                          fontSize: "0.9rem",
                          color: "rgba(17, 17, 17, 0.6)",
                          margin: 0,
                          lineHeight: 1.5,
                        }}
                      >
                        Official filed copy ({doc.formType}) for {doc.dateAdded}.
                      </p>
                    </div>
                  </div>

                  {/* Download Action Button */}
                  <a
                    href={doc.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.6rem",
                      width: "100%",
                      padding: "0.85rem 1.5rem",
                      backgroundColor: "#C6203F",
                      color: "#ffffff",
                      fontWeight: 700,
                      fontSize: "0.92rem",
                      borderRadius: "8px",
                      textDecoration: "none",
                      letterSpacing: "0.02em",
                      boxShadow: "0 4px 15px rgba(198, 32, 63, 0.25)",
                      transition: "all 0.25s ease",
                    }}
                    className="hover:bg-[#a81b35]"
                  >
                    <span>Download Return</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
