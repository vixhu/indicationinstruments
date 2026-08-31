"use client";

import React, { useState } from "react";

const HUBSPOT_PORTAL = "49225833";
const HUBSPOT_FORM = "21125c05-8824-4bb9-9eb5-4d023c22269e";

export default function BlogNewsletter({ title, slug }: { title?: string; slug?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    setErrorMessage("");
    try {
      const response = await fetch(
        "https://indication-client-api.vichu.xyz/newsletter/subscribe",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim() }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setStatus("success");
        setEmail("");
      } else {
        if (response.status === 422 && data.detail) {
          const msg = Array.isArray(data.detail)
            ? data.detail.map((e: any) => e.msg).join(", ")
            : JSON.stringify(data.detail);
          setErrorMessage(msg);
        } else if (data.detail) {
          setErrorMessage(typeof data.detail === 'string' ? data.detail : JSON.stringify(data.detail));
        } else if (data.message) {
          setErrorMessage(data.message);
        } else {
          setErrorMessage("Something went wrong. Please try again.");
        }
        setStatus("error");
      }
    } catch (err) {
      setErrorMessage("Network error. Please try again later.");
      setStatus("error");
    }
  };

  return (
    <>
      <style>{`
        .blog-newsletter-card {
          margin-top: 3.5rem;
          margin-bottom: 2.5rem;
          padding: 3rem 2.5rem;
          background-color: #ffffff;
          color: #111111;
          border: 1px solid rgba(0, 0, 0, 0.08);
          border-radius: 16px;
          font-family: var(--font-funnel-sans), sans-serif;
          box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.06);
        }
        .blog-newsletter-form {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          max-width: 580px;
        }
        .blog-newsletter-input {
          flex: 1 1 280px;
          padding: 0.85rem 1.25rem;
          border-radius: 6px;
          background-color: #f9fafb;
          border: 1px solid #d1d5db;
          color: #111111;
          font-size: 1rem;
          outline: none;
          font-family: inherit;
        }
        .blog-newsletter-btn {
          padding: 0.85rem 2rem;
          border-radius: 6px;
          background-color: #C6203F;
          color: #ffffff;
          border: none;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: inherit;
        }
        @media screen and (max-width: 767px) {
          .blog-newsletter-card {
            margin-top: 2rem !important;
            margin-bottom: 2rem !important;
            padding: 1.5rem 1.15rem !important;
            border-radius: 12px !important;
          }
          .blog-newsletter-form {
            flex-direction: column !important;
            max-width: 100% !important;
          }
          .blog-newsletter-input {
            width: 100% !important;
            flex: none !important;
          }
          .blog-newsletter-btn {
            width: 100% !important;
            padding: 0.85rem 1.25rem !important;
          }
        }
      `}</style>

      <div className="blog-newsletter-card">
        <div style={{ maxWidth: "100%" }}>
          {/* RED BADGE */}
          <div
            className="label is-black"
            style={{
              backgroundColor: "#C6203F",
              color: "#ffffff",
              border: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.4rem 0.9rem",
              borderRadius: "4px",
              marginBottom: "1.25rem",
            }}
          >
            <div
              className="icon-embed-custom w-embed"
              style={{ width: "6px", height: "6px", display: "flex" }}
            >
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
            <div
              className="t-label-1-rg text-weight-semibold"
              style={{
                fontSize: "0.8rem",
                letterSpacing: "1px",
                textTransform: "uppercase",
                fontFamily: "var(--font-funnel-sans), sans-serif",
              }}
            >
              NEWSLETTER
            </div>
          </div>

          <h3
            style={{
              fontSize: "clamp(1.5rem, 5vw, 2.35rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              color: "#111111",
              marginBottom: "0.85rem",
              letterSpacing: "-0.02em",
              fontFamily: "var(--font-funnel-sans), sans-serif",
            }}
          >
            Subscribe for the latest updates
          </h3>

          <p
            style={{
              fontSize: "1.05rem",
              lineHeight: 1.5,
              color: "rgba(17, 17, 17, 0.75)",
              marginBottom: "1.75rem",
              fontFamily: "var(--font-funnel-sans), sans-serif",
              maxWidth: "100%",
            }}
          >
            Get engineering insights, heavy machinery comparisons, and instrumentation stories delivered directly to your inbox.
          </p>

          {status === "success" ? (
            <div
              style={{
                padding: "1rem 1.25rem",
                backgroundColor: "rgba(34, 197, 94, 0.12)",
                border: "1px solid rgba(34, 197, 94, 0.3)",
                borderRadius: "6px",
                color: "#15803d",
                fontWeight: 600,
                fontFamily: "var(--font-funnel-sans), sans-serif",
              }}
            >
              ✓ Thank you for subscribing! You are on the list.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="blog-newsletter-form">
              <input
                type="email"
                required
                maxLength={100}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your work email"
                className="blog-newsletter-input"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="blog-newsletter-btn"
                style={{
                  opacity: status === "loading" ? 0.7 : 1,
                  cursor: status === "loading" ? "not-allowed" : "pointer",
                }}
              >
                {status === "loading" ? "Subscribing..." : "Subscribe"}
              </button>
            </form>
          )}

          {status === "error" && (
            <div
              style={{
                marginTop: "0.75rem",
                color: "#dc2626",
                fontSize: "0.9rem",
                fontFamily: "var(--font-funnel-sans), sans-serif",
              }}
            >
              {errorMessage || "Something went wrong. Please try again."}
            </div>
          )}

          <div
            style={{
              marginTop: "1.25rem",
              fontSize: "0.85rem",
              color: "rgba(17, 17, 17, 0.45)",
              lineHeight: 1.4,
              fontFamily: "var(--font-funnel-sans), sans-serif",
            }}
          >
            By submitting, you agree to receive updates from Indication Instruments.
          </div>
        </div>
      </div>
    </>
  );
}
