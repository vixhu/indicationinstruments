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
    <div className="automated_header" ref={headerRef}>
      <div className="padding-global">
        <div className="container-large">
          <h2 data-reveal="true" className="t-heading-3-md" style={{ transition: "all 0.3s ease" }}>
            {activeCategory}
          </h2>
        </div>
      </div>
    </div>
  );
}
