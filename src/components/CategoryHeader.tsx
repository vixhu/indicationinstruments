"use client";

import React, { useEffect, useState, useRef } from "react";

export default function CategoryHeader() {
  const [activeCategory, setActiveCategory] = useState("Our Product Categories");
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 991px)");

    const setup = () => {
      if (mq.matches) {
        setActiveCategory("Our Product Categories");
        return undefined;
      }

      const items = document.querySelectorAll(".automated_item");
      if (!items.length) return undefined;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const categoryName = entry.target.getAttribute("data-category");
              if (categoryName) {
                setActiveCategory(categoryName);
              }
            } else if (entry.target === items[0] && entry.boundingClientRect.top > 0) {
              setActiveCategory("Our Product Categories");
            }
          });
        },
        {
          rootMargin: "-40% 0px -40% 0px",
          threshold: 0,
        }
      );

      items.forEach((item) => observer.observe(item));
      return () => {
        items.forEach((item) => observer.unobserve(item));
        observer.disconnect();
      };
    };

    let teardown = setup();
    const onChange = () => {
      teardown?.();
      teardown = setup();
    };

    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      teardown?.();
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
