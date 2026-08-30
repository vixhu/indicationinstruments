"use client";

import React, { useEffect, useState, useRef } from "react";

export default function CategoryHeader() {
  const [activeCategory, setActiveCategory] = useState("Our Product Categories");
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Select all the automated item sections
    const items = document.querySelectorAll(".automated_item");
    if (!items || items.length === 0) return;

    // Set up an Intersection Observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const categoryName = entry.target.getAttribute("data-category");
            if (categoryName) {
              setActiveCategory(categoryName);
            }
          } else {
            // If the first item leaves the viewport by scrolling up, revert to default
            if (entry.target === items[0] && entry.boundingClientRect.top > 0) {
              setActiveCategory("Our Product Categories");
            }
          }
        });
      },
      {
        // Adjust the root margin to trigger when the item hits the middle of the viewport
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0,
      }
    );

    items.forEach((item) => observer.observe(item));

    return () => {
      items.forEach((item) => observer.unobserve(item));
      observer.disconnect();
    };
  }, []);

  return (
    <div
      className="automated_header"
      ref={headerRef}
      style={{
        paddingBottom: "1.5rem",
        backgroundColor: "rgba(255, 255, 255, 0.85)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <div className="padding-global">
        <div className="container-large automated_header-inner" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
          <div
            className="label"
            style={{
              backgroundColor: "#C6203F",
              color: "#ffffff",
              padding: "0.5rem 1rem",
              borderRadius: "4px",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              width: "fit-content",
              marginBottom: "1rem",
              marginLeft: "auto",
              marginRight: "auto",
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
              CATEGORIES
            </div>
          </div>
          <h2 data-reveal="true" className="t-heading-3-md" style={{ textAlign: "center", transition: "all 0.3s ease", margin: 0 }}>
            {activeCategory}
          </h2>
        </div>
      </div>
    </div>
  );
}
