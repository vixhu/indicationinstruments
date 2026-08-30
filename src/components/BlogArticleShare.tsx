"use client";

import React, { useState } from "react";

export default function BlogArticleShare({ title, slug }: { title: string; slug: string }) {
  const [copied, setCopied] = useState(false);

  const getUrl = () => {
    if (typeof window !== "undefined") {
      return window.location.href;
    }
    return `https://www.indicationinstruments.com/blog/${slug}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const url = getUrl();
  const encodedTitle = encodeURIComponent(title);
  const encodedUrl = encodeURIComponent(url);

  return (
    <>
      <style>{`
        .blog-share-card {
          margin-top: 3rem;
          margin-bottom: 0;
          padding: 1.75rem 2rem;
          background-color: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 14px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          font-family: var(--font-funnel-sans), sans-serif;
        }
        .blog-share-btns {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.6rem;
        }
        .blog-share-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          padding: 0.6rem 1.1rem;
          border-radius: 8px;
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
          color: #374151;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 600;
          transition: all 0.15s ease;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
          font-family: inherit;
        }
        @media screen and (max-width: 767px) {
          .blog-share-card {
            margin-top: 2rem !important;
            margin-bottom: 0 !important;
            padding: 1.25rem 1rem !important;
            border-radius: 12px !important;
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 1.25rem !important;
          }
          .blog-share-btns {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            width: 100% !important;
            gap: 0.5rem !important;
          }
          .blog-share-btn {
            width: 100% !important;
            padding: 0.7rem 0.5rem !important;
            font-size: 0.85rem !important;
          }
        }
      `}</style>

      <div className="blog-share-card">
        <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
          <div
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "10px",
              backgroundColor: "#ffffff",
              border: "1px solid #e5e7eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#C6203F",
              flexShrink: 0,
            }}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: "1rem", color: "#111827", lineHeight: 1.25 }}>
              Share this article
            </div>
            <div style={{ fontSize: "0.85rem", color: "#6b7280", marginTop: "2px" }}>
              Pass this technical comparison along to your team
            </div>
          </div>
        </div>

        <div className="blog-share-btns">
          {/* LINKEDIN */}
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="blog-share-btn"
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = "#0077b5";
              e.currentTarget.style.color = "#0077b5";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = "#e5e7eb";
              e.currentTarget.style.color = "#374151";
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.21a1.66 1.66 0 0 0-1.66 1.66 1.66 1.66 0 0 0 1.66 1.66 1.66 1.66 0 0 0 1.66-1.66Z" />
            </svg>
            <span>LinkedIn</span>
          </a>

          {/* X / TWITTER */}
          <a
            href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="blog-share-btn"
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = "#111111";
              e.currentTarget.style.color = "#111111";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = "#e5e7eb";
              e.currentTarget.style.color = "#374151";
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <span>Post</span>
          </a>

          {/* EMAIL */}
          <a
            href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
            className="blog-share-btn"
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = "#C6203F";
              e.currentTarget.style.color = "#C6203F";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = "#e5e7eb";
              e.currentTarget.style.color = "#374151";
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <span>Email</span>
          </a>

          {/* COPY LINK */}
          <button
            type="button"
            onClick={handleCopy}
            className="blog-share-btn"
            style={{
              backgroundColor: copied ? "rgba(34, 197, 94, 0.12)" : "#ffffff",
              borderColor: copied ? "rgba(34, 197, 94, 0.4)" : "#e5e7eb",
              color: copied ? "#15803d" : "#374151",
              cursor: "pointer",
            }}
          >
            {copied ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Copied!</span>
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
                <span>Copy Link</span>
              </>
            )}
          </button>
        </div>
      </div>
    </>
  );
}
