"use client";

import React, { useState } from "react";

const CLIP =
  "polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)";

function cleanQuestionText(text: string): string {
  if (!text) return "";
  return text.replace(/^(Q\d+[:.-]?\s*|Question\s*\d+[:.-]?\s*)/i, "").trim();
}

function cleanAnswerText(text: string): string {
  if (!text) return "";
  return text.replace(/^(A\d+[:.-]?\s*|Answer\s*\d+[:.-]?\s*)/i, "").trim();
}

export default function BlogArticleFaq({
  heading,
  items,
}: {
  heading?: string | null;
  items: Array<{ q: string; a: string }>;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="blog-article-faq" style={{ margin: "0 0" }}>
      {heading !== null && (
        <h2 style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.4rem)", fontWeight: 800, marginBottom: "1.5rem", color: "#111111" }}>
          {heading || "Frequently Asked Questions"}
        </h2>
      )}
      <div className="blog-article-faq-list">
        {items.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="faq-item"
              style={{
                position: "relative",
                backgroundColor: "#ffffff",
                border: isOpen ? "1px solid rgba(198,32,63,0.28)" : "1px solid #eaeaea",
                clipPath: CLIP,
                overflow: "hidden",
                transition: "background 0.3s ease, border-color 0.3s ease, box-shadow 0.2s ease",
                boxShadow: isOpen ? "0 8px 24px rgba(0,0,0,0.06)" : "none",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: 28,
                  height: 1,
                  background: isOpen ? "#C6203F" : "rgba(12,12,12,0.08)",
                  transformOrigin: "top left",
                  transform: "translateY(16px) translateX(-1px) rotate(-45deg)",
                  pointerEvents: "none",
                }}
              />
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  width: 28,
                  height: 1,
                  background: isOpen ? "#C6203F" : "rgba(12,12,12,0.08)",
                  transformOrigin: "bottom right",
                  transform: "translateY(-16px) translateX(1px) rotate(-45deg)",
                  pointerEvents: "none",
                }}
              />
              <button
                type="button"
                className="faq6_question"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  width: "100%",
                  padding: "1.25rem 1.5rem",
                  background: "transparent",
                  border: 0,
                  cursor: "pointer",
                  textAlign: "left",
                  color: "inherit",
                  font: "inherit",
                }}
              >
                <span className="t-heading-6-rg text-weight-semibold is-question" style={{ color: "#111", margin: 0 }}>
                  {cleanQuestionText(faq.q)}
                </span>
                <span
                  className="t-heading-4-md"
                  aria-hidden="true"
                  style={{
                    marginLeft: "1rem",
                    fontWeight: 300,
                    color: isOpen ? "#C6203F" : "#666",
                    transform: isOpen ? "rotate(45deg)" : "none",
                    transition: "transform 0.3s ease, color 0.3s ease",
                    lineHeight: 1,
                    flexShrink: 0,
                  }}
                >
                  +
                </span>
              </button>
              <div
                className="faq6_answer"
                style={{
                  display: "grid",
                  gridTemplateRows: isOpen ? "1fr" : "0fr",
                  backgroundColor: "#ffffff",
                  color: "#111111",
                  transition: "grid-template-rows 0.35s cubic-bezier(0.625, 0.05, 0, 1)",
                }}
              >
                <div style={{ overflow: "hidden", backgroundColor: "#ffffff" }}>
                  <div style={{ padding: "0 1.5rem 1.25rem 1.5rem" }}>
                    <p className="t-paragraph-3-rg" style={{ color: "#111111", margin: 0, lineHeight: "1.65" }}>
                      {cleanAnswerText(faq.a)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
