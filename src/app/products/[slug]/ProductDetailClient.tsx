"use client";
import React, { useEffect, useState } from "react";
import GridScan from "@/components/GridScan/GridScan";
import { ParsedProductData } from "@/lib/products";
import BlogArticleFaq from "@/components/BlogArticleFaq";

interface ProductDetailClientProps {
  data: ParsedProductData;
  slug: string;
}

export default function ProductDetailClient({ data, slug }: ProductDetailClientProps) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = ["specifications", "features-grid", "why-us", "faq"];
      let activeId = "";
      const threshold = window.innerHeight * 0.6; // 60% from the top

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Use a very generous threshold for the last item, or a standard one for others
          const isLastItem = id === sectionIds[sectionIds.length - 1];
          const currentThreshold = isLastItem ? window.innerHeight * 0.85 : window.innerHeight * 0.6;

          if (rect.top <= currentThreshold) {
            activeId = id;
          }
        }
      }

      const links = document.querySelectorAll(".blog-posts-filters-category");
      links.forEach((link) => {
        if (activeId && link.getAttribute("href") === `#${activeId}`) {
          link.classList.add("is-active-section");
        } else {
          link.classList.remove("is-active-section");
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    const timeout = setTimeout(handleScroll, 100);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeout);
    };
  }, []);

  const leftHighlights = data.highlights.slice(0, Math.ceil(data.highlights.length / 2));
  const rightHighlights = data.highlights.slice(Math.ceil(data.highlights.length / 2));

  return (
    <>
      <div>
        <div className="global-styles">
          <div className="w-embed">
            <style
              dangerouslySetInnerHTML={{
                __html: `
  :root {
    interpolate-size: allow-keywords;
  }
  ::before, ::after {
    box-sizing: border-box;
  }
  textarea { field-sizing: content; }
  a,
  .w-input,
  .w-select,
  .w-tab-link,
  .w-nav-link,
  .w-nav-brand,
  .w-dropdown-btn,
  .w-dropdown-toggle,
  .w-slider-arrow-left,
  .w-slider-arrow-right,
  .w-dropdown-link {
    color: inherit;
    text-decoration: inherit;
    font-size: inherit;
  }
  *[tabindex]:focus-visible,
  input[type="file"]:focus-visible {
    outline: 0.125rem solid #C6203F;
    outline-offset: 0.125rem;
  }
  .w-richtext > :not(div):first-child, .w-richtext > div:first-child > :first-child {
    margin-top: 0 !important;
  }
  .w-richtext>:last-child, .w-richtext ol li:last-child, .w-richtext ul li:last-child {
    margin-bottom: 0 !important;
  }
  .pointer-events-off {
    pointer-events: none;
  }
  .pointer-events-on {
    pointer-events: auto;
  }
  .container-medium,.container-small, .container-large {
    margin-right: auto !important;
    margin-left: auto !important;
  }
  .blog-posts-filters-category {
    display: flex !important;
    justify-content: flex-start !important;
    align-items: center !important;
    padding: 0.75rem 1.25rem !important;
    border-radius: 4px !important;
    width: 100% !important;
    text-align: left !important;
    box-sizing: border-box;
  }
  .blog-posts-filters-category.is-active-section {
    background-color: #C6203F !important;
    color: #ffffff !important;
  }
  .the-problem-item {
    position: relative;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    background: rgba(255, 255, 255, 0.4);
    border: 1px solid rgba(12, 12, 12, 0.06);
    clip-path: polygon(24px 0, 100% 0, 100% 100%, 0 100%, 0 24px);
    overflow: hidden;
  }
  .the-problem-item::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 40px;
    height: 1px;
    background: rgba(12, 12, 12, 0.06);
    transform-origin: top left;
    transform: translateY(24px) translateX(-2px) rotate(-45deg);
    pointer-events: none;
  }
  [data-button-anim-target]{
    transition: transform 0.525s cubic-bezier(0.625, 0.05, 0, 1);
  }
  .btn-icon-content__text{
    --text-duplicate-distance: 1.5em;
    text-shadow: 0px var(--text-duplicate-distance) currentColor;
  }
  @media (hover:hover) and (pointer:fine){
    .btn-icon-link:hover .btn-icon-content__text{ transform: translate(0px, calc(-1 * var(--text-duplicate-distance))); }
    .btn-icon-link:hover .btn-icon-icon__arrow{ transform: translate(200%, 0px); }
    .btn-icon-link:hover .btn-icon-content__bg{ transform: translate(0px, 0%); }
  }
  @media (max-width: 991px) {
    .robot_grid-item-accordion-content {
      max-height: 0px;
      overflow: hidden;
      transition: max-height 0.45s cubic-bezier(0.42, 0, 0.2, 1);
    }
    .robot_grid-item.is-open .robot_grid-item-accordion-content {
      max-height: 1000px;
    }
  }

  /* Desktop Grid Layout for Overview */
  @media (min-width: 992px) {
    .robot_grid {
      display: grid;
      grid-template-columns: 1fr 1.4fr 1fr;
      gap: 3rem;
      align-items: start;
      position: relative;
      margin-top: 4rem;
    }
    .robot_grid-left, .robot_grid-right {
      display: flex;
      flex-direction: column;
      gap: 3rem;
    }
    .robot_grid-middle {
      position: sticky;
      top: 15vh;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .robot_grid-item {
      display: flex;
      gap: 1.5rem;
      align-items: flex-start;
      cursor: pointer;
    }
    .robot_grid-item-content {
      display: flex;
      gap: 1.5rem;
      align-items: flex-start;
      width: 100%;
    }
    .robot_grid-item-left {
      flex-shrink: 0;
    }
    .robot_grid-item-right {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      flex: 1;
    }
    .the-problem-item-number {
      position: relative;
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: rgba(198, 32, 63, 0.05);
    }
    .corners.is-number .corner {
      position: absolute;
      color: #C6203F;
    }
    .corner.is-top-left { top: 0; left: 0; }
    .corner.is-top-right { top: 0; right: 0; }
    .corner.is-bottom-left { bottom: 0; left: 0; }
    .corner.is-bottom-right { bottom: 0; right: 0; }
    .robot_grid-item-arrow-down {
      display: none; /* Hide accordion arrow on desktop */
    }
    .robot_grid-item-bottom-line {
      display: none;
    }
    
    /* Left align hero section on desktop */
    .home-hero .home-hero_heading {
      align-items: flex-start !important;
    }
    .home-hero .hero-left-with-label {
      align-items: flex-start !important;
      text-align: left !important;
    }
    .home-hero .home-hero_subtext {
      justify-content: flex-start !important;
    }
    .home-hero .btn-group {
      justify-content: flex-start !important;
      align-items: flex-start !important;
      margin-left: 0 !important;
      width: 100% !important;
    }
    .home-hero .home-hero_subtext-text {
      text-align: left !important;
    }
    .home-hero .t-heading-1-md,
    .home-hero .t-paragraph-1-rg {
      text-align: left !important;
    }
    .hide-desktop {
      display: none !important;
    }
  }
  @media screen and (max-width: 991px) {
    .home-hero .btn-group.hide-tablet {
      display: none !important;
    }
    .home-hero .margin-top.margin-24 > .btn-icon-link.hide-desktop,
    .home-hero .margin-top.margin-24.hide-desktop > .button.scroll-to {
      width: fit-content !important;
    }
  }
`,
              }}
            />
          </div>
        </div>
        <main className="main-wrapper max-width-full">
          {/* HERO SECTION */}
          <section
            data-theme-trigger="top"
            data-theme="light"
            className="home-hero"
          >
            <div className="home-hero-video-wrapper">
              <div className="home-hero_video-bg">
                <div className="main-hero-bg-cover" />
                <div className="main-hero-bg-media-video w-embed">
                  <div
                    style={{ width: "100%", height: "100%" }}
                    className="w-background-video w-background-video-atom"
                  >
                    <video
                      playsInline
                      loop
                      autoPlay
                      muted
                      data-wf-ignore="true"
                      data-object-fit="cover"
                      poster="/assets/hero-poster.avif"
                    >
                      <source
                        src="https://player.vimeo.com/progressive_redirect/playback/1156496826/rendition/1080p/file.mp4%20(1080p).mp4?loc=external&signature=751f031684b5d3f0294349d8d59f40ffcf51ca61815613f3c364e184cd4c8057"
                        data-wf-ignore="true"
                      />
                    </video>
                  </div>
                </div>
                <img
                  className="main-hero-bg-media is-image"
                  src="/assets/902ce2a80cc1bd2a44dc4bdeb8cf7b4822a3b78b%20(1).avif"
                  alt={`${data.title} background`}
                  sizes="(max-width: 2560px) 100vw, 2560px"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
            </div>
            <div className="home-hero_component">
              <div className="home-hero_top padding-global padding-section-large">
                <div className="home-hero_row">
                  <div
                    id="w-node-_864296f9-3b7e-3134-0cd7-4af987d45a40-bcfd0c37"
                    className="home-hero_heading"
                  >
                    <div className="hero-left-with-label">
                      <div className="label is-black">
                        <div className="icon-embed-custom w-embed" style={{ color: "white" }}>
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
                        <div className="t-label-1-rg text-weight-semibold" style={{ color: "white" }}>
                          {data.label}
                        </div>
                      </div>
                      <h1
                        data-reveal="true"
                        className="t-heading-1-md text-wrap-balance"
                      >
                        {data.title}
                        <br />
                      </h1>
                    </div>
                    <div
                      data-distance="-2em"
                      data-reveal-group
                      className="btn-group hide-tablet"
                    >
                      <a
                        href="#request-datasheet"
                        className="btn-icon-link w-inline-block"
                      >
                        <div className="btn-icon-content">
                          <div className="btn-icon-content__mask">
                            <span
                              data-button-anim-target
                              className="btn-icon-content__text"
                            >
                              Request Data Sheet
                            </span>
                          </div>
                          <div
                            data-icon-size="normal"
                            className="btn-icon-icon"
                          >
                            <div
                              data-button-anim-target
                              className="btn-icon-icon__bg"
                            />
                            <div className="btn-icon-icon__wrap">
                              <div className="btn-icon-icon__list">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="100%"
                                  viewBox="0 0 10 8"
                                  fill="none"
                                  data-button-anim-target
                                  className="btn-icon-icon__arrow"
                                >
                                  <path
                                    d="M7.62096 4.84513L0 4.84513L0 3.15487L7.62096 3.15487L5.72173 0.875L7.56099 0.875L10 3.70519V4.29481L7.56099 7.125H5.72173L7.62096 4.84513Z"
                                    fill="currentColor"
                                  />
                                </svg>
                              </div>
                            </div>
                          </div>
                          <div
                            data-button-anim-target
                            className="btn-icon-content__bg"
                          />
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="home-hero_buttons">
                  <div className="home-hero_sticky-button-wrapper padding-global padding-section-small">
                    <div
                      id="w-node-_864296f9-3b7e-3134-0cd7-4af987d45a68-bcfd0c37"
                      className="home-hero_sticky-button"
                    >
                      <div className="hide-tablet">
                        <a
                          href="#overview"
                          className="button scroll-to is-transparent w-inline-block"
                        >
                          <p>Scroll to discover</p>
                          <div className="scroll-to-icon w-embed">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="100%"
                              height="100%"
                              viewBox="0 0 36 36"
                              fill="none"
                              preserveAspectRatio="xMidYMid meet"
                              aria-hidden="true"
                              role="img"
                            >
                              <g clipPath="url(#clip0_4595_97)">
                                <rect
                                  width={36}
                                  height={36}
                                  rx={2}
                                  fill="#C6203F"
                                  fillOpacity="0.16"
                                />
                                <path
                                  d="M17.1549 20.621L17.1549 13L18.8451 13L18.8451 20.621L21.125 18.7217L21.125 20.561L18.2948 23L17.7052 23L14.875 20.561L14.875 18.7217L17.1549 20.621Z"
                                  fill="#C6203F"
                                />
                              </g>
                              <defs>
                                <clipPath id="clip0_4595_97">
                                  <rect
                                    width={36}
                                    height={36}
                                    rx={2}
                                    fill="white"
                                  />
                                </clipPath>
                              </defs>
                            </svg>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="home-hero_row max-width-full">
                  <div className="home-hero_subtext padding-section-small">
                    <div
                      id="w-node-_864296f9-3b7e-3134-0cd7-4af987d45a70-bcfd0c37"
                      className="home-hero_subtext-text padding-bottom"
                    >
                      <p data-reveal="true" className="t-paragraph-1-rg">
                        {data.shortDescription}
                      </p>
                    </div>
                    <div className="margin-top margin-24">
                      <a
                        href="#request-datasheet"
                        className="btn-icon-link hide-desktop w-inline-block"
                      >
                        <div className="btn-icon-content">
                          <div className="btn-icon-content__mask">
                            <span
                              data-button-anim-target
                              className="btn-icon-content__text"
                            >
                              Request Data Sheet
                            </span>
                          </div>
                          <div
                            data-icon-size="normal"
                            className="btn-icon-icon"
                          >
                            <div
                              data-button-anim-target
                              className="btn-icon-icon__bg"
                            />
                            <div className="btn-icon-icon__wrap">
                              <div className="btn-icon-icon__list">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="100%"
                                  viewBox="0 0 10 8"
                                  fill="none"
                                  data-button-anim-target
                                  className="btn-icon-icon__arrow"
                                >
                                  <path
                                    d="M7.62096 4.84513L0 4.84513L0 3.15487L7.62096 3.15487L5.72173 0.875L7.56099 0.875L10 3.70519V4.29481L7.56099 7.125H5.72173L7.62096 4.84513Z"
                                    fill="currentColor"
                                  />
                                </svg>
                              </div>
                            </div>
                          </div>
                          <div
                            data-button-anim-target
                            className="btn-icon-content__bg"
                          />
                        </div>
                      </a>
                    </div>
                    <div className="margin-top margin-24 hide-desktop">
                      <a
                        href="#overview"
                        className="button scroll-to is-transparent w-inline-block"
                      >
                        <p>Scroll to discover</p>
                        <div className="scroll-to-icon w-embed">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="100%"
                            height="100%"
                            viewBox="0 0 36 36"
                            fill="none"
                            preserveAspectRatio="xMidYMid meet"
                            aria-hidden="true"
                            role="img"
                          >
                            <g clipPath="url(#clip0_4595_97)">
                              <rect
                                width={36}
                                height={36}
                                rx={2}
                                fill="#C6203F"
                                fillOpacity="0.16"
                              />
                              <path
                                d="M17.1549 20.621L17.1549 13L18.8451 13L18.8451 20.621L21.125 18.7217L21.125 20.561L18.2948 23L17.7052 23L14.875 20.561L14.875 18.7217L17.1549 20.621Z"
                                fill="#C6203F"
                              />
                            </g>
                            <defs>
                              <clipPath id="clip0_4595_97">
                                <rect
                                  width={36}
                                  height={36}
                                  rx={2}
                                  fill="white"
                                />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* OVERVIEW SECTION */}
          <section
            id="overview"
            data-theme="dark"
            data-theme-trigger="top"
            data-wf--platform-overview---robot--variant="base"
            className="robot-section"
          >
            <div className="padding-global">
              <div className="container-large">
                <div
                  className="padding-vertical padding-200 padding-mobile-48"
                  style={{ paddingBottom: "2rem" }}
                >
                  <div className="robot_component">
                    <div className="team-heading" style={{ display: "block" }}>
                      <div
                        className="team-heading-left"
                        style={{ display: "block", width: "100%" }}
                      >
                        <div className="hide-desktop" style={{ width: "100%", display: "flex", justifyContent: "center", marginBottom: "2rem" }}>
                          <img
                            src={data.featuredImage}
                            alt={data.title}
                            style={{ width: "100%", maxWidth: "400px", height: "auto", objectFit: "contain", borderRadius: "16px", boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
                          />
                        </div>
                        <div className="label is-black">
                          <div className="icon-embed-custom w-embed" style={{ color: "white" }}>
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
                          <div className="t-label-1-rg text-weight-semibold" style={{ color: "white" }}>
                            Overview
                          </div>
                        </div>
                        <div
                          style={{
                            display: "block",
                            textAlign: "left",
                            width: "100%",
                            marginTop: "2rem",
                          }}
                        >
                          <h3
                            className="t-heading-3-md"
                            style={{ marginTop: "1.5rem", textAlign: "left" }}
                          >
                            Overview of the {data.title}
                          </h3>
                          <div
                            className="t-paragraph-2-rg"
                            style={{
                              marginTop: "1rem",
                              textAlign: "left",
                              maxWidth: "100%",
                            }}
                          >
                            {data.overviewHtml}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="robot_grid">
                      {/* Left highlights column */}
                      <div className="robot_grid-left">
                        {leftHighlights.map((hl, i) => (
                          <div
                            key={hl.index}
                            className={`robot_grid-item ${activeAccordion === i ? "is-open is-active" : ""}`}
                            onClick={() => setActiveAccordion(activeAccordion === i ? null : i)}
                          >
                            <div className="robot_grid-item-content">
                              <div className="robot_grid-item-left">
                                <div className="the-problem-item-number">
                                  <div className="t-label-1-rg text-weight-semibold">
                                    {hl.index}
                                  </div>
                                  <div className="corners is-number">
                                    <div className="corner is-top-left w-embed">
                                      <svg width={10} height={10} viewBox="0 0 10 10" fill="none">
                                        <path d="M10.5 1H3C1.89543 1 1 1.89543 1 3V10.5" stroke="currentColor" />
                                      </svg>
                                    </div>
                                    <div className="corner is-top-right w-embed">
                                      <svg width={11} height={11} viewBox="0 0 11 11" fill="none">
                                        <path d="M0.5 1H8C9.10457 1 10 1.89543 10 3V10.5" stroke="currentColor" />
                                      </svg>
                                    </div>
                                    <div className="corner is-bottom-left w-embed">
                                      <svg width={11} height={11} viewBox="0 0 11 11" fill="none">
                                        <path d="M10.5 10H3C1.89543 10 1 9.10457 1 8V0.5" stroke="currentColor" />
                                      </svg>
                                    </div>
                                    <div className="corner is-bottom-right w-embed">
                                      <svg width={11} height={11} viewBox="0 0 11 11" fill="none">
                                        <path d="M0.5 10H8C9.10457 10 10 9.10457 10 8V0.5" stroke="currentColor" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="robot_grid-item-right">
                                <h3 className="t-heading-6-rg">{hl.title}</h3>
                                <div className="t-paragraph-3-rg hide-tablet">
                                  {hl.description}
                                </div>
                              </div>
                              <div className="robot_grid-item-arrow-down w-embed">
                                <svg width="100%" height="100%" viewBox="0 0 36 36" fill="none">
                                  <path d="M18 21L13.5 15L22.5 15L18 21Z" fill="currentColor" />
                                </svg>
                              </div>
                            </div>
                            <div className="robot_grid-item-bottom-line">
                              <div className="robot_grid-item-bottom-line-vertical is-left hide-tablet" />
                            </div>
                            <div className="robot_grid-item-accordion-content" style={{ position: "relative" }}>
                              <div className="t-paragraph-3-rg hide-desktop" style={{ paddingTop: "1rem", paddingBottom: "1rem" }}>
                                {hl.description}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Center sticky image */}
                      <div className="robot_grid-middle hide-tablet">
                        <div style={{ width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
                          <img
                            src={data.featuredImage}
                            alt={data.title}
                            style={{ width: "100%", maxWidth: "600px", height: "auto", objectFit: "contain", borderRadius: "16px", boxShadow: "0 20px 50px rgba(0,0,0,0.15)" }}
                          />
                        </div>
                      </div>

                      {/* Right highlights column */}
                      <div className="robot_grid-right">
                        {rightHighlights.map((hl, i) => {
                          const idxOffset = leftHighlights.length + i;
                          return (
                            <div
                              key={hl.index}
                              className={`robot_grid-item is-right ${activeAccordion === idxOffset ? "is-open is-active" : ""}`}
                              onClick={() => setActiveAccordion(activeAccordion === idxOffset ? null : idxOffset)}
                            >
                              <div className="robot_grid-item-content is-right">
                                <div className="robot_grid-item-left">
                                  <div className="the-problem-item-number">
                                    <div className="t-label-1-rg text-weight-semibold">
                                      {hl.index}
                                    </div>
                                    <div className="corners is-number">
                                      <div className="corner is-top-left w-embed">
                                        <svg width={10} height={10} viewBox="0 0 10 10" fill="none">
                                          <path d="M10.5 1H3C1.89543 1 1 1.89543 1 3V10.5" stroke="currentColor" />
                                        </svg>
                                      </div>
                                      <div className="corner is-top-right w-embed">
                                        <svg width={11} height={11} viewBox="0 0 11 11" fill="none">
                                          <path d="M0.5 1H8C9.10457 1 10 1.89543 10 3V10.5" stroke="currentColor" />
                                        </svg>
                                      </div>
                                      <div className="corner is-bottom-left w-embed">
                                        <svg width={11} height={11} viewBox="0 0 11 11" fill="none">
                                          <path d="M10.5 10H3C1.89543 10 1 9.10457 1 8V0.5" stroke="currentColor" />
                                        </svg>
                                      </div>
                                      <div className="corner is-bottom-right w-embed">
                                        <svg width={11} height={11} viewBox="0 0 11 11" fill="none">
                                          <path d="M0.5 10H8C9.10457 10 10 9.10457 10 8V0.5" stroke="currentColor" />
                                        </svg>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="robot_grid-item-right is-right">
                                  <h3 className="t-heading-6-rg">{hl.title}</h3>
                                  <div className="t-paragraph-3-rg hide-tablet">
                                    {hl.description}
                                  </div>
                                </div>
                                <div className="robot_grid-item-arrow-down w-embed">
                                  <svg width="100%" height="100%" viewBox="0 0 36 36" fill="none">
                                    <path d="M18 21L13.5 15L22.5 15L18 21Z" fill="currentColor" />
                                  </svg>
                                </div>
                              </div>
                              <div className="robot_grid-item-bottom-line">
                                <div className="robot_grid-item-bottom-line-vertical is-right hide-tablet" />
                              </div>
                              <div className="robot_grid-item-accordion-content">
                                <div className="robot_grid-item-image-outer is-right">
                                  <div className="t-paragraph-3-rg hide-desktop">
                                    {hl.description}
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <div className="robot-btn-wrapper">
                      <a
                        href="#features"
                        className="button scroll-to is-transparent is-dark w-inline-block"
                      >
                        <p>discover more</p>
                        <div className="scroll-to-icon w-embed">
                          <svg width={36} height={36} viewBox="0 0 36 36" fill="none">
                            <rect width={36} height={36} rx={2} fill="currentColor" />
                            <path
                              d="M17.1549 20.621L17.1549 13L18.8451 13L18.8451 20.621L21.125 18.7217L21.125 20.561L18.2948 23L17.7052 23L14.875 20.561L14.875 18.7217L17.1549 20.621Z"
                              fill="#0C0C0C"
                            />
                          </svg>
                        </div>
                      </a>
                      <div className="automated-platform-item-border" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* STICKY NAV & SPECIFICATIONS / FEATURES / WHY US */}
          <section
            id="features"
            data-theme="dark"
            data-theme-trigger="top"
            className="overview-section"
          >
            <div className="padding-global">
              <div className="container-large">
                <div
                  className="padding-vertical"
                  style={{ paddingTop: "2rem" }}
                >
                  <div className="overview_component">
                    <div className="overview-menu">
                      <div className="blog-posts-filters-wrapper">
                        <div className="blog-posts-filters-categories">
                          <div>
                            <a
                              href="#specifications"
                              className="blog-posts-filters-category t-paragraph-4-rg text-weight-medium w-inline-block is-active-section"
                            >
                              <div className="t-paragraph-4-rg text-weight-medium">
                                Specifications
                              </div>
                            </a>
                          </div>

                          <div>
                            <a
                              href="#features-grid"
                              className="blog-posts-filters-category t-paragraph-4-rg text-weight-medium w-inline-block"
                            >
                              <div className="t-paragraph-4-rg text-weight-medium">
                                Features
                              </div>
                            </a>
                          </div>
                          <div>
                            <a
                              href="#why-us"
                              className="blog-posts-filters-category t-paragraph-4-rg text-weight-medium w-inline-block"
                            >
                              <div className="t-paragraph-4-rg text-weight-medium">
                                Why Us
                              </div>
                            </a>
                          </div>
                          {data.faqs && data.faqs.length > 0 && (
                            <div>
                              <a
                                href="#faq"
                                className="blog-posts-filters-category t-paragraph-4-rg text-weight-medium w-inline-block"
                              >
                                <div className="t-paragraph-4-rg text-weight-medium">
                                  FAQ
                                </div>
                              </a>
                            </div>
                          )}

                          <a
                            href="/contact"
                            className="btn-icon-link is-sticky-left w-inline-block"
                          >
                            <div className="btn-icon-content is-medium is-black">
                              <div className="btn-icon-content__mask">
                                <span
                                  data-button-anim-target
                                  className="btn-icon-content__text"
                                >
                                  Talk to our team
                                </span>
                              </div>
                              <div
                                data-icon-size="normal"
                                className="btn-icon-icon is-medium"
                              >
                                <div
                                  data-button-anim-target
                                  className="btn-icon-icon__bg is-medium"
                                />
                                <div className="btn-icon-icon__wrap">
                                  <div className="btn-icon-icon__list">
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="100%"
                                      viewBox="0 0 10 8"
                                      fill="none"
                                      data-button-anim-target
                                      className="btn-icon-icon__arrow"
                                    >
                                      <path
                                        d="M7.62096 4.84513L0 4.84513L0 3.15487L7.62096 3.15487L5.72173 0.875L7.56099 0.875L10 3.70519V4.29481L7.56099 7.125H5.72173L7.62096 4.84513Z"
                                        fill="currentColor"
                                      />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <div
                                data-button-anim-target
                                className="btn-icon-content__bg is-black"
                              />
                            </div>
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* SPECIFICATIONS */}
                    <div
                      id="specifications"
                      className="overview-right-wrapper"
                      style={{ scrollMarginTop: "120px" }}
                    >
                      <div className="overview-right">
                        <div className="overview-heading">
                          <div className="label is-black">
                            <div className="icon-embed-custom w-embed" style={{ color: "white" }}>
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
                            <div className="t-label-1-rg text-weight-semibold" style={{ color: "white" }}>
                              Specifications
                            </div>
                          </div>
                          <h2 className="t-heading-3-md" data-reveal="true">
                            Technical Specifications
                          </h2>
                        </div>
                        <div className="overview-content">
                          <div className="t-paragraph-2-rg">
                            Core hardware, I/O, interface, and operating parameters for {data.title}.
                          </div>
                        </div>
                        <div
                          className="l4a-specifications-grid"
                          aria-label={`${data.title} technical specifications`}
                        >
                          <div className="l4a-spec-board">
                            {data.specifications.map((spec, index) => (
                              <article
                                className={`l4a-spec-tile is-${spec.tone}`}
                                key={`${spec.heading}-${index}`}
                              >
                                <div className="l4a-spec-tile__scan" aria-hidden="true" />
                                <span className="l4a-spec-tile__index t-label-1-rg">
                                  {String(index + 1).padStart(2, "0")}
                                </span>
                                <h3 className="l4a-spec-tile__heading">{spec.heading}</h3>
                                <p className="l4a-spec-tile__detail">
                                  {spec.detail}
                                </p>
                                <span className="l4a-spec-tile__mark" aria-hidden="true" />
                              </article>
                            ))}
                          </div>
                        </div>
                        <div className="overview-right-bg" />
                      </div>

                      {/* FEATURES */}
                      <div
                        id="features-grid"
                        className="overview-right"
                        style={{ scrollMarginTop: "120px" }}
                      >
                        <div className="overview-heading">
                          <div className="label is-black">
                            <div className="icon-embed-custom w-embed" style={{ color: "white" }}>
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
                            <div className="t-label-1-rg text-weight-semibold" style={{ color: "white" }}>
                              Features
                            </div>
                          </div>
                          <h2 className="t-heading-3-md">
                            Features of our {data.title}
                          </h2>
                        </div>
                        <div className="overview-content">
                          <div className="t-paragraph-2-rg">
                            Hardware, interface, and protection capabilities built into the {data.title}.
                          </div>
                        </div>
                        <ol className="l4a-features-list" aria-label={`${data.title} features`}>
                          {data.features.map((feature, index) => (
                            <li className="l4a-feature-row" key={`${feature}-${index}`}>
                              <span className="l4a-feature-row__index">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <p className="l4a-feature-row__heading">{feature}</p>
                            </li>
                          ))}
                        </ol>
                        <div className="overview-right-bg" />
                      </div>

                      {/* WHY US */}
                      <div
                        id="why-us"
                        className="overview-right"
                        style={{ scrollMarginTop: "120px" }}
                      >
                        <div className="overview-heading">
                          <div className="label is-black">
                            <div className="icon-embed-custom w-embed" style={{ color: "white" }}>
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
                            <div className="t-label-1-rg text-weight-semibold" style={{ color: "white" }}>
                              Why Us
                            </div>
                          </div>
                          <h2 className="t-heading-3-md">
                            Why Choose Indication Instruments for {data.title}?
                          </h2>
                        </div>
                        <div className="overview-content">
                          <div className="t-paragraph-2-rg">
                            Backed by decades of Tier-1 OEM engineering excellence, rigorous test standards, and specialized precision manufacturing.
                          </div>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gridColumn: "1 / -1",
                            position: "relative",
                            zIndex: 2,
                            width: "100%",
                            marginTop: "2rem",
                          }}
                        >
                          <div
                            style={{
                              display: "grid",
                              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                              gap: "2.5rem 3rem",
                              borderTop: "1px solid rgba(200,200,200,0.25)",
                              padding: "3rem 0",
                            }}
                          >
                            {data.whyUsPoints.map((point) => (
                              <div
                                key={point.index}
                                style={{
                                  display: "flex",
                                  flexDirection: "column",
                                  alignItems: "flex-start",
                                  gap: "1rem",
                                }}
                              >
                                <div className="the-problem-item-number">
                                  <div className="t-label-1-rg text-weight-semibold">
                                    {point.index}
                                  </div>
                                  <div className="corners is-number">
                                    <div className="corner is-top-left w-embed">
                                      <svg width="10" height="10" viewBox="0 0 10 10">
                                        <path d="M10.5 1H3C1.89543 1 1 1.89543 1 3V10.5" stroke="currentColor" />
                                      </svg>
                                    </div>
                                    <div className="corner is-top-right w-embed">
                                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                                        <path d="M0.5 1H8C9.10457 1 10 1.89543 10 3V10.5" stroke="currentColor" />
                                      </svg>
                                    </div>
                                    <div className="corner is-bottom-left w-embed">
                                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                                        <path d="M10.5 10H3C1.89543 10 1 9.10457 1 8V0.5" stroke="currentColor" />
                                      </svg>
                                    </div>
                                    <div className="corner is-bottom-right w-embed">
                                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                                        <path d="M0.5 10H8C9.10457 10 10 9.10457 10 8V0.5" stroke="currentColor" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                                <h3
                                  className="t-heading-6-rg text-weight-bold"
                                  style={{ marginTop: "0.25rem" }}
                                >
                                  {point.title}
                                </h3>
                                <p className="t-paragraph-3-rg">
                                  {point.description}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="overview-right-bg" />
                      </div>

                      {/* FAQ SECTION */}
                      {data.faqs && data.faqs.length > 0 && (
                        <div
                          id="faq"
                          className="overview-right"
                          style={{ scrollMarginTop: "120px", marginTop: "3rem" }}
                        >
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gridColumn: "1 / -1",
                              position: "relative",
                              zIndex: 2,
                              width: "100%",
                            }}
                          >
                            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", marginBottom: "1.5rem" }}>
                              <div className="label is-black" style={{ marginBottom: "1rem" }}>
                                <div className="icon-embed-custom w-embed" style={{ color: "white" }}>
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
                                <div className="t-label-1-rg text-weight-semibold" style={{ color: "white" }}>
                                  FAQ
                                </div>
                              </div>
                              <h2 className="t-heading-3-md">
                                Frequently Asked Questions
                              </h2>
                            </div>
                            <BlogArticleFaq
                              heading={null}
                              items={data.faqs.map(f => ({ q: f.question, a: f.answer }))}
                            />
                          </div>
                          <div className="overview-right-bg" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* REQUEST DATASHEET FORM */}
          <section
            id="request-datasheet"
            data-theme="dark"
            className="cta-section"
            style={{
              backgroundColor: "#0C0C0C",
              marginBottom: "2rem",
              position: "relative",
              zIndex: 1,
              overflow: "hidden",
            }}
          >
            <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 0 }}>
              <GridScan scanColor="#C6203F" style={{}} className="" />
            </div>
            <div className="padding-global" style={{ position: "relative", zIndex: 1 }}>
              <div className="container-large">
                <div
                  className="padding-vertical padding-160"
                  style={{ paddingTop: "5rem", paddingBottom: "5rem" }}
                >
                  <style
                    dangerouslySetInnerHTML={{
                      __html: `
                    .cta-flex-layout {
                      display: flex;
                      flex-direction: row;
                      align-items: flex-start;
                      gap: 80px;
                      width: 100%;
                    }
                    .cta-left-side {
                      flex: 0 0 420px;
                      display: flex;
                      flex-direction: column;
                      gap: 0;
                    }
                    @media (max-width: 768px) {
                      .cta-flex-layout {
                        flex-direction: column;
                        gap: 40px;
                      }
                      .cta-left-side {
                        flex: none;
                        width: 100%;
                      }
                    }
                  `,
                    }}
                  />
                  <div className="cta_component cta-flex-layout">
                    {/* Left side */}
                    <div className="cta-left-side">
                      <div className="margin-bottom margin-24">
                        <div className="label-group">
                          <div className="label is-black">
                            <div className="icon-embed-custom w-embed" style={{ color: "white" }}>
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
                            <div className="t-label-1-rg text-weight-semibold" style={{ color: "white" }}>
                              REQUEST
                            </div>
                          </div>
                        </div>
                      </div>

                      <h2 className="t-heading-2-md" style={{ color: "white" }}>
                        Request the{" "}
                        <span style={{ color: "#C6203F" }}>data sheet</span>
                      </h2>

                      <p
                        className="t-paragraph-1-rg"
                        style={{
                          marginTop: "1.5rem",
                          opacity: 0.7,
                          color: "white",
                        }}
                      >
                        Send us your information and our technical engineering team will email you the
                        full specification sheet, drawing files, and pricing structure.
                      </p>

                      <div
                        style={{
                          marginTop: "2.5rem",
                          display: "flex",
                          flexDirection: "column",
                          gap: "1rem",
                        }}
                      >
                        <a
                          href="mailto:sales@indicationinstruments.com"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "1rem",
                            padding: "1.25rem 1.5rem",
                            border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: "10px",
                            background: "rgba(255,255,255,0.04)",
                            textDecoration: "none",
                          }}
                        >
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#C6203F"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            style={{ flexShrink: 0 }}
                          >
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                            <polyline points="22,6 12,13 2,6"></polyline>
                          </svg>
                          <div>
                            <p
                              style={{
                                fontSize: "0.7rem",
                                letterSpacing: "0.15em",
                                textTransform: "uppercase",
                                opacity: 0.5,
                                marginBottom: "4px",
                                color: "white",
                              }}
                            >
                              EMAIL US
                            </p>
                            <p
                              style={{
                                fontWeight: 600,
                                color: "#fff",
                                margin: 0,
                              }}
                            >
                              sales@indicationinstruments.com
                            </p>
                          </div>
                        </a>

                        <a
                          href="tel:+919810607901"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "1rem",
                            padding: "1.25rem 1.5rem",
                            border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: "10px",
                            background: "rgba(255,255,255,0.04)",
                            textDecoration: "none",
                          }}
                        >
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#C6203F"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            style={{ flexShrink: 0 }}
                          >
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                          </svg>
                          <div>
                            <p
                              style={{
                                fontSize: "0.7rem",
                                letterSpacing: "0.15em",
                                textTransform: "uppercase",
                                opacity: 0.5,
                                marginBottom: "4px",
                                color: "white",
                              }}
                            >
                              CALL US
                            </p>
                            <p
                              style={{
                                fontWeight: 600,
                                color: "#fff",
                                margin: 0,
                              }}
                            >
                              +91 9810607901
                            </p>
                          </div>
                        </a>
                      </div>
                    </div>

                    <div className="l4a-datasheet">
                      <div className="l4a-datasheet__head">
                        <span className="l4a-datasheet__kicker t-label-1-rg">
                          {data.title} documentation
                        </span>
                        <h3 className="l4a-datasheet__title">
                          Request the datasheet
                        </h3>
                        <p className="l4a-datasheet__intro">
                          We’ll send the product datasheet directly to your inbox.
                        </p>
                      </div>
                      {formSubmitted ? (
                        <div style={{ padding: "2rem", backgroundColor: "rgba(198, 32, 63, 0.1)", borderRadius: "8px", border: "1px solid #C6203F", textAlign: "center" }}>
                          <h4 style={{ color: "#C6203F", fontWeight: 700, marginBottom: "0.5rem" }}>Thank you!</h4>
                          <p style={{ color: "#333333", fontSize: "14px" }}>
                            Your request for {data.title} datasheet has been received. Our team will contact you shortly.
                          </p>
                        </div>
                      ) : (
                        <form
                          className="l4a-datasheet__form"
                          onSubmit={(e) => {
                            e.preventDefault();
                            setFormSubmitted(true);
                          }}
                        >
                          <div className="l4a-datasheet__row">
                            <label className="l4a-datasheet__field">
                              <span>Full name *</span>
                              <input type="text" name="name" placeholder="Your name" required />
                            </label>
                            <label className="l4a-datasheet__field">
                              <span>Email *</span>
                              <input
                                type="email"
                                name="email"
                                placeholder="you@company.com"
                                required
                              />
                            </label>
                          </div>
                          <label className="l4a-datasheet__field">
                            <span>Phone number</span>
                            <input type="tel" name="phone" placeholder="+91 98765 43210" />
                          </label>
                          <label className="l4a-datasheet__field">
                            <span>Message</span>
                            <textarea
                              name="message"
                              rows={4}
                              defaultValue={`I would like to request the datasheet and specifications for ${data.title}.`}
                            />
                          </label>
                          <button type="submit" className="l4a-datasheet__submit">
                            <span>Submit request</span>
                            <svg width="14" height="10" viewBox="0 0 10 8" fill="none" aria-hidden="true">
                              <path
                                d="M7.62096 4.84513L0 4.84513L0 3.15487L7.62096 3.15487L5.72173 0.875L7.56099 0.875L10 3.70519V4.29481L7.56099 7.125H5.72173L7.62096 4.84513Z"
                                fill="currentColor"
                              />
                            </svg>
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
