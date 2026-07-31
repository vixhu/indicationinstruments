"use client";
import React, { useEffect } from "react";
import GridScan from "../../../components/GridScan/GridScan";

export default function Page() {
  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = ["specifications", "features-grid", "why-us"];
      let activeId = "";
      const threshold = window.innerHeight * 0.6; // 60% from the top

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // The last section whose top is above the threshold becomes the active one
          if (rect.top <= threshold) {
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
    // Call once to set initial state
    const timeout = setTimeout(handleScroll, 100);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <>
      <div>
        <div className="global-styles">
          <div className="w-embed">
            <style
              dangerouslySetInnerHTML={{
                __html:
                  '\n  :root {\n    /* Allows \'auto\' to be used as an end result smoothly. */\n    interpolate-size: allow-keywords;\n  }\n  /* Allows for pseudo elements to be exactly sized */\n  ::before, ::after {\n    box-sizing: border-box;\n  }\n\n  /* Allows for text resizing in a field text area */\n  textarea { field-sizing: content; }\n\n  /* Ensure all elements inherit the color from its parent */\n  a,\n  .w-input,\n  .w-select,\n  .w-tab-link,\n  .w-nav-link,\n  .w-nav-brand,\n  .w-dropdown-btn,\n  .w-dropdown-toggle,\n  .w-slider-arrow-left,\n  .w-slider-arrow-right,\n  .w-dropdown-link {\n    color: inherit;\n    text-decoration: inherit;\n    font-size: inherit;\n  }\n\n  /* Focus state style for keyboard navigation for the focusable elements */\n  *[tabindex]:focus-visible,\n  input[type="file"]:focus-visible {\n    outline: 0.125rem solid #C6203F;\n    outline-offset: 0.125rem;\n  }\n\n  /* Get rid of top margin on first element in any rich text element */\n  .w-richtext > :not(div):first-child, .w-richtext > div:first-child > :first-child {\n    margin-top: 0 !important;\n  }\n\n  /* Get rid of bottom margin on last element in any rich text element */\n  .w-richtext>:last-child, .w-richtext ol li:last-child, .w-richtext ul li:last-child {\n    margin-bottom: 0 !important;\n  }\n\n  /* Prevent all click and hover interaction with an element */\n  .pointer-events-off {\n    pointer-events: none;\n  }\n\n  /* Enables all click and hover interaction with an element */\n  .pointer-events-on {\n    pointer-events: auto;\n  }\n\n  /* Create a class of .div-square which maintains a 1:1 dimension of a div */\n  .div-square::after {\n    content: "";\n    display: block;\n    padding-bottom: 100%;\n  }\n\n  /* Make sure containers never lose their center alignment */\n  .container-medium,.container-small, .container-large {\n    margin-right: auto !important;\n    margin-left: auto !important;\n  }\n\n\n  /* Apply "..." after 3 lines of text */\n  .text-style-3lines {\n    display: -webkit-box;\n    overflow: hidden;\n    -webkit-line-clamp: 3;\n    -webkit-box-orient: vertical;\n  }\n\n  /* Apply "..." after 2 lines of text */\n  .text-style-2lines {\n    display: -webkit-box;\n    overflow: hidden;\n    -webkit-line-clamp: 2;\n    -webkit-box-orient: vertical;\n  }\n\n  /* Adds inline flex display */\n  .display-inlineflex {\n    display: inline-flex;\n  }\n\n  /* These classes are never overwritten */\n  .hide {\n    display: none !important;\n  }\n\n  /* Remove default Webflow chevron from form select */\n  select{\n    -webkit-appearance:none;\n  }\n\n\n  @media screen and (max-width: 991px) {\n    .hide, .hide-tablet {\n      display: none !important;\n    }\n  }\n  @media screen and (max-width: 767px) {\n    .hide-mobile-landscape{\n      display: none !important;\n    }\n  }\n  @media screen and (max-width: 479px) {\n    .hide-mobile{\n      display: none !important;\n    }\n  }\n\n  .margin-0 {\n    margin: 0rem !important;\n  }\n\n  .padding-0 {\n    padding: 0rem !important;\n  }\n\n  .spacing-clean {\n    padding: 0rem !important;\n    margin: 0rem !important;\n  }\n\n  .margin-top {\n    margin-right: 0rem !important;\n    margin-bottom: 0rem !important;\n    margin-left: 0rem !important;\n  }\n\n  .padding-top {\n    padding-right: 0rem !important;\n    padding-bottom: 0rem !important;\n    padding-left: 0rem !important;\n  }\n\n  .margin-right {\n    margin-top: 0rem !important;\n    margin-bottom: 0rem !important;\n    margin-left: 0rem !important;\n  }\n\n  .padding-right {\n    padding-top: 0rem !important;\n    padding-bottom: 0rem !important;\n    padding-left: 0rem !important;\n  }\n\n  .margin-bottom {\n    margin-top: 0rem !important;\n    margin-right: 0rem !important;\n    margin-left: 0rem !important;\n  }\n\n  .padding-bottom {\n    padding-top: 0rem !important;\n    padding-right: 0rem !important;\n    padding-left: 0rem !important;\n  }\n\n  .margin-left {\n    margin-top: 0rem !important;\n    margin-right: 0rem !important;\n    margin-bottom: 0rem !important;\n  }\n\n  .padding-left {\n    padding-top: 0rem !important;\n    padding-right: 0rem !important;\n    padding-bottom: 0rem !important;\n  }\n\n  .margin-horizontal {\n    margin-top: 0rem !important;\n    margin-bottom: 0rem !important;\n  }\n\n  .padding-horizontal {\n    padding-top: 0rem !important;\n    padding-bottom: 0rem !important;\n  }\n\n  .margin-vertical {\n    margin-right: 0rem !important;\n    margin-left: 0rem !important;\n  }\n\n  .padding-vertical {\n    padding-right: 0rem !important;\n    padding-left: 0rem !important;\n  }\n\n  /* Apply "..." at 100% width */\n  .truncate-width { \n    width: 100%; \n    white-space: nowrap; \n    overflow: hidden; \n    text-overflow: ellipsis; \n  }\n  /* Removes native scrollbar */\n  .no-scrollbar {\n    -ms-overflow-style: none;\n    overflow: -moz-scrollbars-none; \n  }\n\n  .no-scrollbar::-webkit-scrollbar {\n    display: none;\n  }\n\n  .main-hero-bg-media {\n    --inset: 0px;\n    --radius: 0px;\n    clip-path: inset(var(--inset) var(--inset) var(--inset) var(--inset) round var(--radius));\n    -webkit-clip-path: inset(var(--inset) var(--inset) var(--inset) var(--inset) round var(--radius));\n    will-change: clip-path;\n  }\n\n  [animated-gradient="true"] {\n    display: inline-block;\n    background: white -webkit-gradient(linear, left top, right top,\n      from(white),\n      color-stop(0.5, #C6203F),\n      to(white)) 0 0 no-repeat;\n    background-image: linear-gradient(90deg, white 0%, #C6203F 50%, white 100%);\n    -webkit-background-clip: text;\n    background-clip: text;\n    -webkit-text-fill-color: transparent;\n    -webkit-background-size: 150px 100%;\n    background-size: 150px 100%;\n    -webkit-animation-name: shine;\n    -webkit-animation-duration: 4s;\n    -webkit-animation-iteration-count: infinite;\n    animation-name: shine;\n    animation-duration: 4s;\n    animation-iteration-count: infinite;\n    -webkit-animation-timing-function: ease-out;\n    animation-timing-function: ease-out;\n  }\n  @-webkit-keyframes shine {\n    0%, 10%   { background-position: -1000px 0; }\n    20%       { background-position:    0    0; }\n    100%      { background-position: 1000px  0; }\n  }\n  @keyframes shine {\n    0%, 10%   { background-position: -1000px 0; }\n    20%       { background-position:    0    0; }\n    100%      { background-position: 1000px  0; }\n  }\n\n  [animated-gradient-onceaa="true"] {\n    display: inline-block;\n    background: white -webkit-gradient(\n      linear, left top, right top,\n      from(white),\n      color-stop(0.5, #C6203F),\n      to(white)\n    ) 0 0 no-repeat;\n    background-image: linear-gradient(90deg, white 0%, #C6203F 50%, white 100%);\n    -webkit-background-clip: text;\n    background-clip: text;\n    -webkit-text-fill-color: transparent;\n    -webkit-background-size: 150px 100%;\n    background-size: 50% 100%;\n    animation-name: shine-2; /* 🔥 nowa nazwa */\n    animation-duration: 4s;\n    animation-timing-function: ease-out;\n    animation-iteration-count: 1; /* ✅ tylko raz */\n    animation-fill-mode: forwards; /* ✅ zostaje na końcu */\n  }\n\n  @keyframes shine-2 {\n    0% {\n      background-position: -1000px 0;\n    }\n    100% {\n      background-position: 130% 0;\n    }\n  }\n\n  .heading-wrap {\n    overflow: hidden;\n    height: 0;\n  }\n\n  /*.heading-wrap:first-child {\n    height: auto;\n  }*/\n\n  .heading-wrap h1 {\n    transform: translateY(100%);\n    margin: 0;\n  }\n\n  .heading-wrap:first-child h1 {\n    transform: translateY(0); /* pierwszy bez animacji */\n  }\n',
              }}
            />
            <style
              dangerouslySetInnerHTML={{
                __html:
                  '\n\n  .the-problem-item {\n    position: relative;\n    backdrop-filter: blur(12px);\n    -webkit-backdrop-filter: blur(12px);\n    background: rgba(255, 255, 255, 0.4);\n    border: 1px solid rgba(12, 12, 12, 0.06);\n    clip-path: polygon(24px 0, 100% 0, 100% 100%, 0 100%, 0 24px);\n    overflow: hidden;\n  }\n\n  /* ukośna ramka w ścięciu */\n  .the-problem-item::before {\n    content: "";\n    position: absolute;\n    top: 0;\n    left: 0;\n    width: 40px;\n    height: 1px;\n    background: rgba(12, 12, 12, 0.06);\n    transform-origin: top left;\n    transform: translateY(24px) translateX(-2px) rotate(-45deg);\n    pointer-events: none;\n  }\n\n  /* Global attribute to easily control easing and timing of all targetted elements */\n  [data-button-anim-target]{\n    transition: transform 0.525s cubic-bezier(0.625, 0.05, 0, 1);\n  }\n\n  /* Fake a duplicate text element using text shadow without blur  */\n  /* We save the distance in a variable for easy use in the CSS animation */\n  .btn-icon-content__text{\n    --text-duplicate-distance: 1.5em;\n    text-shadow: 0px var(--text-duplicate-distance) currentColor;\n  }\n\n  /* Only apply hover animations if they are actually not supported */\n  @media (hover:hover) and (pointer:fine){\n\n    .btn-icon-link:hover .btn-icon-content__text{ transform: translate(0px, calc(-1 * var(--text-duplicate-distance))); }\n\n    .btn-icon-link:hover .btn-icon-icon__arrow{ transform: translate(200%, 0px); }\n\n    .btn-icon-link:hover .btn-icon-content__bg{ transform: translate(0px, 0%); }\n\n  }\n',
              }}
            />
            <style
              dangerouslySetInnerHTML={{
                __html:
                  '\n\n  .circle-bg-gradient {\n    position: absolute;\n    inset: 0;\n    pointer-events: none;\n    z-index: 10;\n    background-color: #f1f7f6;\n\n    /* Mniejszy środek maski */\n    -webkit-mask-image: radial-gradient(\n      circle at var(--mx, 50%) var(--my, 50%),\n      transparent 0%,\n      transparent 0%,\n      #f1f7f6 25%\n    );\n    mask-image: radial-gradient(\n      circle at var(--mx, 50%) var(--my, 50%),\n      transparent 0%,\n      transparent 0%,\n      #f1f7f6 25%\n    );\n\n    -webkit-mask-repeat: no-repeat;\n    mask-repeat: no-repeat;\n    -webkit-mask-size: 100% 100%;\n    mask-size: 100% 100%;\n  }\n\n  .split-chars {\n    display: inline-block;\n    color: var(--c-light-light-gray);\n    transition: color 0.4s ease-out;\n  }\n\n  .split-chars.show {\n    animation: var(--animation-name, color-transition) 0.5s forwards;\n  }\n\n  .the-solution-mobile-video video,\n  .automated-platform-item-middle-img.is-mobile video {\n    z-index: 999;\n  }\n\n  .w-nav-brand,\n  .btn-icon-content,\n  .btn-icon-content__bg,\n  .navbar14_dropdown-toggle,\n  .navbar14_link,\n  .navbar23_menu-dropdown {\n    transition: 0.15s;\n  }\n\n  .theme--dark .w-nav-brand {\n    color: var(--_primitives---opacity--c-black);\n  }\n\n  .theme--dark .navbar14_container .btn-icon-content,\n  .theme--dark .navbar14_container .btn-icon-content__bg {\n    background-color: var(--_primitives---opacity--c-black);\n    color: white;\n  }\n\n  .theme--dark .navbar14_dropdown-toggle,\n  .theme--dark .navbar14_link,\n  .theme--dark .button-block-19,\n  .theme--dark .navbar14_dropdown-link,\n  .theme--dark .navbar23_menu-dropdown {\n    color: var(--_primitives---opacity--c-black);\n    background-color: rgba(0, 0, 0, 0.08)\n  }\n\n\n  .theme--dark .navbar14_dropdown-toggle:hover,\n  .theme--dark .navbar14_link:hover,\n  .theme--dark .button-block-19:hover,\n  .theme--dark .navbar14_dropdown-link:hover {\n    color: var(--_primitives---opacity--c-black);\n    background-color: #C6203F;\n  }\n\n\n  .blog-posts-filters-category.is-active-section {\n    background-color: #C6203F;\n  }\n\n  .team-list-item-img-desc {\n    transition: 0.3s;\n  }\n\n  .is-active .team-list-item .team-list-item-img-desc {\n    opacity: 1;\n  }\n  .team-list-item-content-bottom,\n  .team-list-item-content-txt {\n    transition: 0.525s cubic-bezier(0.625, 0.05, 0, 1);\n  }\n\n  .is-active .team-list-item-content .team-list-item-content-txt {\n    color: var(--_primitives---opacity--c-black);\n  }\n\n  .is-active .team-list-item-content .team-list-item-content-bottom {\n    height: 100%;\n  }\n\n  .is-active .team-list-item-img-desc-wrapper {\n    z-index: 99;\n  }\n\n  .form_message-success-wrapper.hide-success {\n    display: none !important;\n  } \n\n  .navbar14_link.w--current {\n    background: #C6203F;\n    color: black;\n  }\n\n  .the-solution-content-item-inner.is-bullet:last-of-type {\n    border: none;\n  }\n\n  .cky-notice-btn-wrapper .cky-btn,\n  .cky-prefrence-btn-wrapper .cky-btn {\n    background-color: var(--_primitives---opacity--c-black) !important;\n    border-color: var(--_primitives---opacity--c-black) !important;\n  }\n\n  .cky-notice-btn-wrapper .cky-btn-customize {\n    background-color: transparent !important;\n    color: var(--_primitives---opacity--c-black) !important;\n  }\n\n  .cky-switch input[type="checkbox"]:checked {\n    background-color: var(--_primitives---opacity--c-black) !important;\n  }\n\n  .cky-btn-revisit-wrapper {\n    background-color: #C6203F !important;\n    color: var(--_primitives---opacity--c-black) !important;\n  }\n  .theme--dark .navbar14_dropdown-list.w--open a {\n    color: var(--_primitives---opacity--c-black);\n  }\n  .navbar14_dropdown-list.w--open a {\n    color: white;\n  }\n\n  @media screen and (max-width: 991px) {\n    .navbar14_dropdown-list.w--open a {\n      color: var(--_primitives---opacity--c-black);\n    }\n  }\n  #play-video {\n    display: none;\n  }\n  .blog-featured-item .blog-featured-item-image {\n    opacity: 1;\n    transition: opacity 0.3s ease;\n  }\n\n  .blog-featured-item:hover .blog-featured-item-image {\n    opacity: 0.8;\n  }\n\n  .blog-featured-item:hover h2 {\n    text-decoration: underline;\n  }\n\n  .blog-posts-item .blog-posts-item-img {\n    opacity: 1;\n    transition: opacity 0.3s ease;\n  }\n\n  .blog-posts-item:hover .blog-posts-item-img {\n    opacity: 0.8;\n  }\n\n  .blog-posts-item:hover .t-heading-6-rg{\n    text-decoration: underline;\n  }\n\n  .navbar14_dropdown-link:hover {\n    color: var(--_primitives---opacity--c-black) !important;\n  }\n  .navbar14_dropdown-link:hover + .navbar14_dropdown-toggle,\n  .navbar14_dropdown-link:hover + .navbar14_menu-dropdown{\n    color: var(--_primitives---opacity--c-black) !important;\n  }\n\n  @media screen and (min-width:992px) {\n    .navbar14_menu-dropdown:hover {\n      color: white !important;\n    }\n  }\n\n  @media screen and (max-width:991px) {\n    .navbar14_menu-dropdown:hover {\n      color: var(--_primitives---opacity--c-black) !important;\n    }\n  }\n\n  .navbar14_dropdown-link.w--current {\n    color: var(--_primitives---opacity--c-black) !important;\n  }\n  \n\n',
              }}
            />
          </div>
          <div className="color-schemes w-embed">
            <style
              dangerouslySetInnerHTML={{
                __html:
                  '\n/* Color Schemes Controls*/\n<meta name="relume-color-schemes" content="false"/>\n\n  .color-scheme-1 {\n/*All sections should point to Color Scheme 1*/\n\n  }\n\n  .color-scheme-2 {\n    --color-scheme-1--text: var(--color-scheme-2--text);\n    --color-scheme-1--background: var(--color-scheme-2--background);\n    --color-scheme-1--foreground: var(--color-scheme-2--foreground);\n    --color-scheme-1--border: var(--color-scheme-2--border);\n    --color-scheme-1--accent: var(--color-scheme-2--accent);\n  }\n\n  .color-scheme-3 {\n    --color-scheme-1--text: var(--color-scheme-3--text);\n    --color-scheme-1--background: var(--color-scheme-3--background);\n    --color-scheme-1--foreground: var(--color-scheme-3--foreground);\n    --color-scheme-1--border: var(--color-scheme-3--border);\n    --color-scheme-1--accent: var(--color-scheme-3--accent);\n  }\n\n  .color-scheme-4 {\n    --color-scheme-1--text: var(--color-scheme-4--text);\n    --color-scheme-1--background: var(--color-scheme-4--background);\n    --color-scheme-1--foreground: var(--color-scheme-4--foreground);\n    --color-scheme-1--border: var(--color-scheme-4--border);\n    --color-scheme-1--accent: var(--color-scheme-4--accent);\n  }\n\n  .color-scheme-5 {\n    --color-scheme-1--text: var(--color-scheme-5--text);\n    --color-scheme-1--background: var(--color-scheme-5--background);\n    --color-scheme-1--foreground: var(--color-scheme-5--foreground);\n    --color-scheme-1--border: var(--color-scheme-5--border);\n    --color-scheme-1--accent: var(--color-scheme-5--accent);\n  }\n\n  .color-scheme-6 {\n    --color-scheme-1--text: var(--color-scheme-6--text);\n    --color-scheme-1--background: var(--color-scheme-6--background);\n    --color-scheme-1--foreground: var(--color-scheme-6--foreground);\n    --color-scheme-1--border: var(--color-scheme-6--border);\n    --color-scheme-1--accent: var(--color-scheme-6--accent);\n  }\n\n  .color-scheme-7 {\n    --color-scheme-1--text: var(--color-scheme-7--text);\n    --color-scheme-1--background: var(--color-scheme-7--background);\n    --color-scheme-1--foreground: var(--color-scheme-7--foreground);\n    --color-scheme-1--border: var(--color-scheme-7--border);\n    --color-scheme-1--accent: var(--color-scheme-7--accent);\n  }\n\n  .color-scheme-8 {\n    --color-scheme-1--text: var(--color-scheme-8--text);\n    --color-scheme-1--background: var(--color-scheme-8--background);\n    --color-scheme-1--foreground: var(--color-scheme-8--foreground);\n    --color-scheme-1--border: var(--color-scheme-8--border);\n    --color-scheme-1--accent: var(--color-scheme-8--accent);\n  }\n\n  .color-scheme-9 {\n    --color-scheme-1--text: var(--color-scheme-9--text);\n    --color-scheme-1--background: var(--color-scheme-9--background);\n    --color-scheme-1--foreground: var(--color-scheme-9--foreground);\n    --color-scheme-1--border: var(--color-scheme-9--border);\n    --color-scheme-1--accent: var(--color-scheme-9--accent);\n  }\n\n  .color-scheme-10 {\n    --color-scheme-1--text: var(--color-scheme-10--text);\n    --color-scheme-1--background: var(--color-scheme-10--background);\n    --color-scheme-1--foreground: var(--color-scheme-10--foreground);\n    --color-scheme-1--border: var(--color-scheme-10--border);\n    --color-scheme-1--accent: var(--color-scheme-10--accent);\n  }\n  \n/* Inherit slider dot colors */\n.w-slider-dot {\n  background-color: var(--color-scheme-1--text);\n  opacity: 0.20;\n}\n\n.w-slider-dot.w-active {\n  background-color: var(--color-scheme-1--text);\n  opacity: 1;\n}\n\n/* Override .w-slider-nav-invert styles */\n.w-slider-nav-invert .w-slider-dot {\n  background-color: var(--color-scheme-1--text) !important;\n  opacity: 0.20 !important;\n}\n\n.w-slider-nav-invert .w-slider-dot.w-active {\n  background-color: var(--color-scheme-1--text) !important;\n  opacity: 1 !important;\n}\n\n',
              }}
            />
          </div>
        </div>
        <main className="main-wrapper max-width-full">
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
                        src="https://player.vimeo.com/progressive_redirect/playback/1156496826/rendition/1080p/file.mp4 (1080p).mp4?loc=external&signature=751f031684b5d3f0294349d8d59f40ffcf51ca61815613f3c364e184cd4c8057"
                        data-wf-ignore="true"
                      />
                    </video>
                  </div>
                </div>
                <img
                  className="main-hero-bg-media is-image"
                  src="/assets/902ce2a80cc1bd2a44dc4bdeb8cf7b4822a3b78b%20(1).avif"
                  alt="Gloved hands loading stacked multiwell plates onto an automated lab platform as part of an integrated biology lab system"
                  sizes="(max-width: 2560px) 100vw, 2560px"
                  loading="eager"
                  fetchPriority="high"
                  srcSet="https://assets/68e8e0e331c43752caa6f5a4/68ff32112f3a67bde882f122_902ce2a80cc1bd2a44dc4bdeb8cf7b4822a3b78b%20(1)-p-500.avif 500w, https://assets/68e8e0e331c43752caa6f5a4/68ff32112f3a67bde882f122_902ce2a80cc1bd2a44dc4bdeb8cf7b4822a3b78b%20(1)-p-800.avif 800w, https://assets/68e8e0e331c43752caa6f5a4/68ff32112f3a67bde882f122_902ce2a80cc1bd2a44dc4bdeb8cf7b4822a3b78b%20(1)-p-1080.avif 1080w, https://assets/902ce2a80cc1bd2a44dc4bdeb8cf7b4822a3b78b%20(1).avif 2560w"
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
                        <div className="icon-embed-custom w-embed" style={{ color: 'white' }}>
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
                        <div className="t-label-1-rg text-weight-semibold" style={{ color: 'white' }}>
                          L4A
                        </div>
                      </div>
                      <h1
                        data-reveal="true"
                        className="t-heading-1-md text-wrap-balance"
                      >
                        L4A Instrument Cluster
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
                        OEM instrument cluster with 4 stepper motor gauges,
                        monochrome EBN display, CAN 2.0B communication, 24
                        digital and 5 analog inputs, UDS bootloader support,
                        multitone buzzer, and water/dust protection.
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
                        <div className="label is-black">
                          <div className="icon-embed-custom w-embed" style={{ color: 'white' }}>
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
                          <div className="t-label-1-rg text-weight-semibold" style={{ color: 'white' }}>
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
                            Overview of the L4A Instrument Cluster
                          </h3>
                          <div
                            className="t-paragraph-2-rg"
                            style={{
                              marginTop: "1rem",
                              textAlign: "left",
                              maxWidth: "100%",
                            }}
                          >
                            Indication Instruments offers the L4A Instrument
                            Cluster, a robust and intelligent vehicle
                            instrumentation solution designed for commercial
                            vehicles, agricultural machinery, construction
                            equipment, mining vehicles, and off-highway
                            machines. The L4A combines four high-precision
                            Sonceboz stepper motor gauges with a centrally
                            positioned 5-inch monochrome EBN display, giving
                            operators experience with accurate vehicle
                            information, system diagnostics, and warning
                            notifications in a single integrated dashboard.
                            Supporting CAN Bus communication, 24 digital and 5
                            analog inputs, audio alerts, and software upgrade
                            capability, the L4A Instrument Cluster delivers
                            dependable performance in demanding operating
                            environments while meeting modern vehicle monitoring
                            requirements.
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="robot_grid">
                      <div className="robot_grid-left">
                        <div className="robot_grid-item is-open">
                          <div className="robot_grid-item-content">
                            <div className="robot_grid-item-left">
                              <div className="the-problem-item-number">
                                <div className="t-label-1-rg text-weight-semibold">
                                  01
                                </div>
                                <div className="corners is-number">
                                  <div className="corner is-top-left w-embed">
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width={10}
                                      height={10}
                                      viewBox="0 0 10 10"
                                      fill="none"
                                      preserveAspectRatio="xMidYMid meet"
                                      aria-hidden="true"
                                      role="img"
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
                              </div>
                            </div>
                            <div className="robot_grid-item-right">
                              <h3 className="t-heading-6-rg">Specifications</h3>
                              <div className="t-paragraph-3-rg hide-tablet">
                                Equipped with Sonceboz stepper motor-driven
                                gauges that provide smooth, accurate, and
                                dependable readings of essential vehicle
                                parameters.
                              </div>
                            </div>
                            <div className="robot_grid-item-arrow-down w-embed">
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
                                <path
                                  d="M18 21L13.5 15L22.5 15L18 21Z"
                                  fill="currentColor"
                                />
                              </svg>
                            </div>
                          </div>
                          <div className="robot_grid-item-bottom-line">
                            <div className="robot_grid-item-bottom-line-vertical is-left hide-tablet" />
                          </div>
                          <div className="robot_grid-item-accordion-content">
                            <div className="robot_grid-item-image-outer">
                              <div className="t-paragraph-3-rg hide-desktop">
                                Equipped with Sonceboz stepper motor-driven
                                gauges that provide smooth, accurate, and
                                dependable readings of essential vehicle
                                parameters.
                              </div>
                              <div className="robot_grid-item-image-wrapper">
                                <div
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    minHeight: "300px",
                                    backgroundColor: "rgba(255,255,255,0.05)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                  }}
                                  className="robot_grid-item-image"
                                >
                                  <span
                                    style={{ color: "rgba(255,255,255,0.2)" }}
                                  >
                                    No Image
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="robot_grid-item">
                          <div className="robot_grid-item-content">
                            <div className="robot_grid-item-left">
                              <div className="the-problem-item-number">
                                <div className="t-label-1-rg text-weight-semibold">
                                  02
                                </div>
                                <div className="corners is-number">
                                  <div className="corner is-top-left w-embed">
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width={10}
                                      height={10}
                                      viewBox="0 0 10 10"
                                      fill="none"
                                      preserveAspectRatio="xMidYMid meet"
                                      aria-hidden="true"
                                      role="img"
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
                              </div>
                            </div>
                            <div className="robot_grid-item-right">
                              <h3 className="t-heading-6-rg">
                                5-inch Monochrome Display
                              </h3>
                              <div className="t-paragraph-3-rg hide-tablet">
                                A high-resolution EBN monochrome display
                                presents warning messages, diagnostics,
                                operating information, and system status in a
                                clear and organized format.
                              </div>
                            </div>
                            <div className="robot_grid-item-arrow-down w-embed">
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
                                <path
                                  d="M18 21L13.5 15L22.5 15L18 21Z"
                                  fill="currentColor"
                                />
                              </svg>
                            </div>
                          </div>
                          <div className="robot_grid-item-bottom-line">
                            <div className="robot_grid-item-bottom-line-vertical is-left hide-tablet" />
                          </div>
                          <div className="robot_grid-item-accordion-content">
                            <div className="robot_grid-item-image-outer">
                              <div className="t-paragraph-3-rg hide-desktop">
                                A high-resolution EBN monochrome display
                                presents warning messages, diagnostics,
                                operating information, and system status in a
                                clear and organized format.
                              </div>
                              <div className="robot_grid-item-image-wrapper">
                                <div
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    minHeight: "300px",
                                    backgroundColor: "rgba(255,255,255,0.05)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                  }}
                                  className="robot_grid-item-image"
                                >
                                  <span
                                    style={{ color: "rgba(255,255,255,0.2)" }}
                                  >
                                    No Image
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="robot_grid-item">
                          <div className="robot_grid-item-content">
                            <div className="robot_grid-item-left">
                              <div className="the-problem-item-number">
                                <div className="t-label-1-rg text-weight-semibold">
                                  03
                                </div>
                                <div className="corners is-number">
                                  <div className="corner is-top-left w-embed">
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width={10}
                                      height={10}
                                      viewBox="0 0 10 10"
                                      fill="none"
                                      preserveAspectRatio="xMidYMid meet"
                                      aria-hidden="true"
                                      role="img"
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
                              </div>
                            </div>
                            <div className="robot_grid-item-right">
                              <h3 className="t-heading-6-rg">
                                CAN Bus Communication
                              </h3>
                              <div className="t-paragraph-3-rg hide-tablet">
                                Supports single CAN Bus communication for
                                seamless integration with vehicle electronic
                                control systems.
                              </div>
                            </div>
                            <div className="robot_grid-item-arrow-down w-embed">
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
                                <path
                                  d="M18 21L13.5 15L22.5 15L18 21Z"
                                  fill="currentColor"
                                />
                              </svg>
                            </div>
                          </div>
                          <div className="robot_grid-item-bottom-line">
                            <div className="robot_grid-item-bottom-line-vertical is-left hide-tablet" />
                          </div>
                          <div className="robot_grid-item-accordion-content">
                            <div className="robot_grid-item-image-outer">
                              <div className="t-paragraph-3-rg hide-desktop">
                                Supports single CAN Bus communication for
                                seamless integration with vehicle electronic
                                control systems.
                              </div>
                              <div className="robot_grid-item-image-wrapper">
                                <div
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    minHeight: "300px",
                                    backgroundColor: "rgba(255,255,255,0.05)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                  }}
                                  className="robot_grid-item-image"
                                >
                                  <span
                                    style={{ color: "rgba(255,255,255,0.2)" }}
                                  >
                                    No Image
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="robot_grid-item">
                          <div className="robot_grid-item-content">
                            <div className="robot_grid-item-left">
                              <div className="the-problem-item-number">
                                <div className="t-label-1-rg text-weight-semibold">
                                  04
                                </div>
                                <div className="corners is-number">
                                  <div className="corner is-top-left w-embed">
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width={10}
                                      height={10}
                                      viewBox="0 0 10 10"
                                      fill="none"
                                      preserveAspectRatio="xMidYMid meet"
                                      aria-hidden="true"
                                      role="img"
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
                              </div>
                            </div>
                            <div className="robot_grid-item-right">
                              <h3 className="t-heading-6-rg">
                                Quick Installation
                              </h3>
                              <div className="t-paragraph-3-rg hide-tablet">
                                Designed with a plug-and-play TE connector
                                architecture for fast and easy vehicle
                                integration.
                              </div>
                            </div>
                            <div className="robot_grid-item-arrow-down w-embed">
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
                                <path
                                  d="M18 21L13.5 15L22.5 15L18 21Z"
                                  fill="currentColor"
                                />
                              </svg>
                            </div>
                          </div>
                          <div className="robot_grid-item-bottom-line">
                            <div className="robot_grid-item-bottom-line-vertical is-left hide-tablet" />
                          </div>
                          <div className="robot_grid-item-accordion-content">
                            <div className="robot_grid-item-image-outer">
                              <div className="t-paragraph-3-rg hide-desktop">
                                Designed with a plug-and-play TE connector
                                architecture for fast and easy vehicle
                                integration.
                              </div>
                              <div className="robot_grid-item-image-wrapper">
                                <div
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    minHeight: "300px",
                                    backgroundColor: "rgba(255,255,255,0.05)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                  }}
                                  className="robot_grid-item-image"
                                >
                                  <span
                                    style={{ color: "rgba(255,255,255,0.2)" }}
                                  >
                                    No Image
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="robot_grid-middle">
                        <div style={{ position: "sticky", top: "15%", display: "flex", justifyContent: "center", alignItems: "center", width: "100%", height: "100%", padding: "2rem" }}>
                          <img
                            src="/assets/instrument_cluster.png"
                            alt="L4A Instrument Cluster"
                            style={{ width: "100%", maxWidth: "500px", height: "auto", objectFit: "contain", borderRadius: "16px", boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}
                          />
                        </div>
                      </div>
                      <div className="robot_grid-right">
                        <div className="robot_grid-item is-right">
                          <div className="robot_grid-item-content is-right">
                            <div className="robot_grid-item-left">
                              <div className="the-problem-item-number">
                                <div className="t-label-1-rg text-weight-semibold">
                                  05
                                </div>
                                <div className="corners is-number">
                                  <div className="corner is-top-left w-embed">
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width={10}
                                      height={10}
                                      viewBox="0 0 10 10"
                                      fill="none"
                                      preserveAspectRatio="xMidYMid meet"
                                      aria-hidden="true"
                                      role="img"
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
                              </div>
                            </div>
                            <div className="robot_grid-item-right is-right">
                              <h3 className="t-heading-6-rg">
                                Comprehensive Vehicle Monitoring
                              </h3>
                              <div className="t-paragraph-3-rg hide-tablet">
                                Multiple analog and digital input channels allow
                                monitoring of numerous vehicle functions from
                                one instrument cluster.
                              </div>
                            </div>
                            <div className="robot_grid-item-arrow-down w-embed">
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
                                <path
                                  d="M18 21L13.5 15L22.5 15L18 21Z"
                                  fill="currentColor"
                                />
                              </svg>
                            </div>
                          </div>
                          <div className="robot_grid-item-bottom-line">
                            <div className="robot_grid-item-bottom-line-vertical is-right hide-tablet" />
                          </div>
                          <div className="robot_grid-item-accordion-content">
                            <div className="robot_grid-item-image-outer is-right">
                              <div className="t-paragraph-3-rg hide-desktop">
                                Multiple analog and digital input channels allow
                                monitoring of numerous vehicle functions from
                                one instrument cluster.
                              </div>
                              <div className="robot_grid-item-image-wrapper">
                                <div
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    minHeight: "300px",
                                    backgroundColor: "rgba(255,255,255,0.05)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                  }}
                                  className="robot_grid-item-image"
                                >
                                  <span
                                    style={{ color: "rgba(255,255,255,0.2)" }}
                                  >
                                    No Image
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="robot_grid-item is-right">
                          <div className="robot_grid-item-content is-right">
                            <div className="robot_grid-item-left">
                              <div className="the-problem-item-number">
                                <div className="t-label-1-rg text-weight-semibold">
                                  06
                                </div>
                                <div className="corners is-number">
                                  <div className="corner is-top-left w-embed">
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width={10}
                                      height={10}
                                      viewBox="0 0 10 10"
                                      fill="none"
                                      preserveAspectRatio="xMidYMid meet"
                                      aria-hidden="true"
                                      role="img"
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
                              </div>
                            </div>
                            <div className="robot_grid-item-right is-right">
                              <h3 className="t-heading-6-rg">
                                Integrated Audio Alerts
                              </h3>
                              <div className="t-paragraph-3-rg hide-tablet">
                                A built-in multi-tone buzzer provides audible
                                warnings for enhanced operator awareness and
                                safety.
                              </div>
                            </div>
                            <div className="robot_grid-item-arrow-down w-embed">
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
                                <path
                                  d="M18 21L13.5 15L22.5 15L18 21Z"
                                  fill="currentColor"
                                />
                              </svg>
                            </div>
                          </div>
                          <div className="robot_grid-item-bottom-line">
                            <div className="robot_grid-item-bottom-line-vertical is-right hide-tablet" />
                          </div>
                          <div className="robot_grid-item-accordion-content">
                            <div className="robot_grid-item-image-outer is-right">
                              <div className="t-paragraph-3-rg hide-desktop">
                                A built-in multi-tone buzzer provides audible
                                warnings for enhanced operator awareness and
                                safety.
                              </div>
                              <div className="robot_grid-item-image-wrapper">
                                <div
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    minHeight: "300px",
                                    backgroundColor: "rgba(255,255,255,0.05)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                  }}
                                  className="robot_grid-item-image"
                                >
                                  <span
                                    style={{ color: "rgba(255,255,255,0.2)" }}
                                  >
                                    No Image
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="robot_grid-item is-right">
                          <div className="robot_grid-item-content is-right">
                            <div className="robot_grid-item-left">
                              <div className="the-problem-item-number">
                                <div className="t-label-1-rg text-weight-semibold">
                                  07
                                </div>
                                <div className="corners is-number">
                                  <div className="corner is-top-left w-embed">
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width={10}
                                      height={10}
                                      viewBox="0 0 10 10"
                                      fill="none"
                                      preserveAspectRatio="xMidYMid meet"
                                      aria-hidden="true"
                                      role="img"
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
                              </div>
                            </div>
                            <div className="robot_grid-item-right is-right">
                              <h3 className="t-heading-6-rg">
                                Software Upgrade Capability
                              </h3>
                              <div className="t-paragraph-3-rg hide-tablet">
                                Firmware can be updated using the integrated UDS
                                Boot Loader, enabling future feature
                                enhancements without hardware modifications.
                              </div>
                            </div>
                            <div className="robot_grid-item-arrow-down w-embed">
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
                                <path
                                  d="M18 21L13.5 15L22.5 15L18 21Z"
                                  fill="currentColor"
                                />
                              </svg>
                            </div>
                          </div>
                          <div className="robot_grid-item-bottom-line">
                            <div className="robot_grid-item-bottom-line-vertical is-right hide-tablet" />
                          </div>
                          <div className="robot_grid-item-accordion-content">
                            <div className="robot_grid-item-image-outer is-right">
                              <div className="t-paragraph-3-rg hide-desktop">
                                Firmware can be updated using the integrated UDS
                                Boot Loader, enabling future feature
                                enhancements without hardware modifications.
                              </div>
                              <div className="robot_grid-item-image-wrapper">
                                <div
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    minHeight: "300px",
                                    backgroundColor: "rgba(255,255,255,0.05)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                  }}
                                  className="robot_grid-item-image"
                                >
                                  <span
                                    style={{ color: "rgba(255,255,255,0.2)" }}
                                  >
                                    No Image
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="robot_grid-item is-right">
                          <div className="robot_grid-item-content is-right">
                            <div className="robot_grid-item-left">
                              <div className="the-problem-item-number">
                                <div className="t-label-1-rg text-weight-semibold">
                                  08
                                </div>
                                <div className="corners is-number">
                                  <div className="corner is-top-left w-embed">
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width={10}
                                      height={10}
                                      viewBox="0 0 10 10"
                                      fill="none"
                                      preserveAspectRatio="xMidYMid meet"
                                      aria-hidden="true"
                                      role="img"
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
                              </div>
                            </div>
                            <div className="robot_grid-item-right is-right">
                              <h3 className="t-heading-6-rg">
                                Built for Harsh Environments
                              </h3>
                              <div className="t-paragraph-3-rg hide-tablet">
                                Rugged construction with EMC compliance, reverse
                                polarity protection, and water and dust
                                resistance ensures reliable long-term
                                performance.
                              </div>
                            </div>
                            <div className="robot_grid-item-arrow-down w-embed">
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
                                <path
                                  d="M18 21L13.5 15L22.5 15L18 21Z"
                                  fill="currentColor"
                                />
                              </svg>
                            </div>
                          </div>
                          <div className="robot_grid-item-bottom-line">
                            <div className="robot_grid-item-bottom-line-vertical is-right hide-tablet" />
                          </div>
                          <div className="robot_grid-item-accordion-content">
                            <div className="robot_grid-item-image-outer is-right">
                              <div className="t-paragraph-3-rg hide-desktop">
                                Rugged construction with EMC compliance, reverse
                                polarity protection, and water and dust
                                resistance ensures reliable long-term
                                performance.
                              </div>
                              <div className="robot_grid-item-image-wrapper">
                                <div
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    minHeight: "300px",
                                    backgroundColor: "rgba(255,255,255,0.05)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                  }}
                                  className="robot_grid-item-image"
                                >
                                  <span
                                    style={{ color: "rgba(255,255,255,0.2)" }}
                                  >
                                    No Image
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="robot-btn-wrapper">
                      <a
                        href="#features"
                        className="button scroll-to is-transparent is-dark w-inline-block"
                      >
                        <p>discover more</p>
                        <div className="scroll-to-icon w-embed">
                          <svg
                            width={36}
                            height={36}
                            viewBox="0 0 36 36"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <rect
                              width={36}
                              height={36}
                              rx={2}
                              fill="currentColor"
                            />
                            <path
                              d="M17.1549 20.621L17.1549 13L18.8451 13L18.8451 20.621L21.125 18.7217L21.125 20.561L18.2948 23L17.7052 23L14.875 20.561L14.875 18.7217L17.1549 20.621Z"
                              fill="#0C0C0C"
                            />
                          </svg>
                        </div>
                      </a>
                      <div className="automated-platform-item-border" />
                    </div>
                    <div className="hide-embed-code w-embed w-script">
                      <style
                        dangerouslySetInnerHTML={{
                          __html:
                            "\n@media (min-width: 992px) {\n\n  /* IMAGES — instant switch (no fade) */\n  .robot_grid-item-image-wrapper {\n    opacity: 0;\n    transition: none; /* 🔥 removed fade */\n    will-change: auto;\n  }\n\n  .robot_grid-item.is-active .robot_grid-item-image-wrapper {\n    opacity: 1;\n  }\n\n  .robot_grid-item.is-leaving .robot_grid-item-image-wrapper {\n    opacity: 0;\n  }\n\n  /* underline stays animated */\n  .robot_grid-item-bottom-line {\n    transition: opacity 0.45s cubic-bezier(0.33, 0, 0.2, 1),\n                width 0.45s cubic-bezier(0.33, 0, 0.2, 1);\n    opacity: 0;\n    width: 0%;\n  }\n\n  .robot_grid-item.is-active .robot_grid-item-bottom-line {\n    width: 100%;\n    opacity: 1;\n  }\n  \n  .robot_grid-item.is-right .robot_grid-item-bottom-line {\n    align-self: end;\n  }\n}\n",
                        }}
                      />
                      <style
                        dangerouslySetInnerHTML={{
                          __html:
                            "\n@media (max-width: 991px) {\n\t.robot_grid-item-arrow-down {\n    transition: transform 0.3s ease;\n    transform: rotate(0deg);\n  }\n\n  .robot_grid-item.is-open .robot_grid-item-arrow-down {\n    transform: rotate(180deg);\n  }\n  .robot_grid-item-accordion-content {\n    max-height: 0px;\n    overflow: hidden;\n    transition: max-height 0.45s cubic-bezier(0.42, 0, 0.2, 1);\n  }\n\n  .robot_grid-item.is-open .robot_grid-item-accordion-content {\n    max-height: 1000px;\n  }\n\n}\n",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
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
                          <div style={{ display: "none" }}>
                            <a
                              fs-toc-element="link"
                              href="#"
                              className="blog-posts-filters-category t-paragraph-4-rg text-weight-medium w-inline-block"
                            >
                              <div className="t-paragraph-4-rg text-weight-medium">
                                Overview
                              </div>
                            </a>
                          </div>
                          <div>
                            <a
                              fs-toc-element="link"
                              href="#specifications"
                              className="blog-posts-filters-category t-paragraph-4-rg text-weight-medium w-inline-block"
                            >
                              <div className="t-paragraph-4-rg text-weight-medium">
                                Specifications
                              </div>
                            </a>
                          </div>

                          <div>
                            <a
                              fs-toc-element="link"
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
                              fs-toc-element="link"
                              href="#why-us"
                              className="blog-posts-filters-category t-paragraph-4-rg text-weight-medium w-inline-block"
                            >
                              <div className="t-paragraph-4-rg text-weight-medium">
                                Why Us
                              </div>
                            </a>
                          </div>

                          <a
                            href="#request-datasheet"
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
                    <div
                      id="specifications"
                      className="overview-right-wrapper"
                      style={{ scrollMarginTop: "120px" }}
                    >
                      <div className="overview-right">
                        <div className="overview-heading">
                          <div className="label is-black">
                            <div className="icon-embed-custom w-embed" style={{ color: 'white' }}>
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
                                <circle
                                  cx={2}
                                  cy={2}
                                  r={2}
                                  fill="currentColor"
                                />
                              </svg>
                            </div>
                            <div className="t-label-1-rg text-weight-semibold" style={{ color: 'white' }}>
                              Specifications
                            </div>
                          </div>
                          <h2 className="t-heading-3-md">
                            Technical Specifications
                          </h2>
                        </div>
                        <div className="overview-content">
                          <div className="t-paragraph-2-rg"></div>
                        </div>
                        <div
                          className="l4a-specifications-grid"
                          aria-label="L4A technical specifications"
                          style={{
                            gridColumn: "1 / -1",
                            position: "relative",
                            zIndex: 2,
                            width: "100%",
                          }}
                        >
                          <div className="l4a-specifications-grid__item">
                            <div className="l4a-specifications-grid__label t-label-1-rg text-weight-semibold">
                              Gauges
                            </div>
                            <div className="l4a-specifications-grid__value t-paragraph-3-rg text-weight-semibold">
                              4 Sonceboz stepper motor driven gauges
                            </div>
                          </div>
                          <div className="l4a-specifications-grid__item">
                            <div className="l4a-specifications-grid__label t-label-1-rg text-weight-semibold">
                              Inputs
                            </div>
                            <div className="l4a-specifications-grid__value t-paragraph-3-rg text-weight-semibold">
                              24 Digital Inputs, 5 Analog Inputs
                            </div>
                          </div>
                          <div className="l4a-specifications-grid__item">
                            <div className="l4a-specifications-grid__label t-label-1-rg text-weight-semibold">
                              Display
                            </div>
                            <div className="l4a-specifications-grid__value t-paragraph-3-rg text-weight-semibold">
                              100 mm x 75 mm Monochrome EBN Type 5
                            </div>
                          </div>
                          <div className="l4a-specifications-grid__item">
                            <div className="l4a-specifications-grid__label t-label-1-rg text-weight-semibold">
                              Warning
                            </div>
                            <div className="l4a-specifications-grid__value t-paragraph-3-rg text-weight-semibold">
                              Multitone Buzzer
                            </div>
                          </div>
                          <div className="l4a-specifications-grid__item">
                            <div className="l4a-specifications-grid__label t-label-1-rg text-weight-semibold">
                              Connectors
                            </div>
                            <div className="l4a-specifications-grid__value t-paragraph-3-rg text-weight-semibold">
                              32-pin &amp; 26-pin TE connectors
                            </div>
                          </div>
                          <div className="l4a-specifications-grid__item">
                            <div className="l4a-specifications-grid__label t-label-1-rg text-weight-semibold">
                              Protection
                            </div>
                            <div className="l4a-specifications-grid__value t-paragraph-3-rg text-weight-semibold">
                              Water &amp; Dust Protection (ISO 9000 Part 16)
                            </div>
                          </div>
                          <div className="l4a-specifications-grid__item">
                            <div className="l4a-specifications-grid__label t-label-1-rg text-weight-semibold">
                              Communication
                            </div>
                            <div className="l4a-specifications-grid__value t-paragraph-3-rg text-weight-semibold">
                              1 CAN 2.0B channel
                            </div>
                          </div>
                          <div className="l4a-specifications-grid__item">
                            <div className="l4a-specifications-grid__label t-label-1-rg text-weight-semibold">
                              Software Update
                            </div>
                            <div className="l4a-specifications-grid__value t-paragraph-3-rg text-weight-semibold">
                              UDS Boot Loader
                            </div>
                          </div>
                        </div>
                        <div className="overview-right-bg" />
                      </div>
                      <div
                        id="features-grid"
                        className="overview-right"
                        style={{ scrollMarginTop: "120px" }}
                      >
                        <div className="overview-heading">
                          <div className="label is-black">
                            <div className="icon-embed-custom w-embed" style={{ color: 'white' }}>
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
                                <circle
                                  cx={2}
                                  cy={2}
                                  r={2}
                                  fill="currentColor"
                                />
                              </svg>
                            </div>
                            <div className="t-label-1-rg text-weight-semibold" style={{ color: 'white' }}>
                              Features
                            </div>
                          </div>
                          <h2 className="t-heading-3-md">
                            Features of Our L4A Instrument Cluster
                          </h2>
                        </div>
                        <div className="overview-content">
                          <div className="t-paragraph-2-rg"></div>
                        </div>
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "0.85rem",
                            marginTop: "2rem",
                            gridColumn: "1 / -1",
                            position: "relative",
                            zIndex: 2,
                            width: "100%",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "0.85rem",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "0.85rem",
                                border: "1px solid rgba(200,200,200,0.25)",
                                borderRadius: "10px",
                                padding: "1rem 1.25rem",
                                backgroundColor: "rgba(255,255,255,0.06)",
                              }}
                            >
                              <svg
                                width="22"
                                height="22"
                                viewBox="0 0 22 22"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                style={{ flexShrink: 0 }}
                              >
                                <rect
                                  width="22"
                                  height="22"
                                  rx="5"
                                  fill="#C6203F"
                                />
                                <path
                                  d="M5.5 11.5L9 15L16.5 7"
                                  stroke="white"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span
                                className="t-paragraph-2-rg"
                                style={{ lineHeight: "1.5" }}
                              >
                                Four Sonceboz stepper motor-driven gauges
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "0.85rem",
                                border: "1px solid rgba(200,200,200,0.25)",
                                borderRadius: "10px",
                                padding: "1rem 1.25rem",
                                backgroundColor: "rgba(255,255,255,0.06)",
                              }}
                            >
                              <svg
                                width="22"
                                height="22"
                                viewBox="0 0 22 22"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                style={{ flexShrink: 0 }}
                              >
                                <rect
                                  width="22"
                                  height="22"
                                  rx="5"
                                  fill="#C6203F"
                                />
                                <path
                                  d="M5.5 11.5L9 15L16.5 7"
                                  stroke="white"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span
                                className="t-paragraph-2-rg"
                                style={{ lineHeight: "1.5" }}
                              >
                                Single CAN Bus communication channel
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "0.85rem",
                                border: "1px solid rgba(200,200,200,0.25)",
                                borderRadius: "10px",
                                padding: "1rem 1.25rem",
                                backgroundColor: "rgba(255,255,255,0.06)",
                              }}
                            >
                              <svg
                                width="22"
                                height="22"
                                viewBox="0 0 22 22"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                style={{ flexShrink: 0 }}
                              >
                                <rect
                                  width="22"
                                  height="22"
                                  rx="5"
                                  fill="#C6203F"
                                />
                                <path
                                  d="M5.5 11.5L9 15L16.5 7"
                                  stroke="white"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span
                                className="t-paragraph-2-rg"
                                style={{ lineHeight: "1.5" }}
                              >
                                5 analog input channels
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "0.85rem",
                                border: "1px solid rgba(200,200,200,0.25)",
                                borderRadius: "10px",
                                padding: "1rem 1.25rem",
                                backgroundColor: "rgba(255,255,255,0.06)",
                              }}
                            >
                              <svg
                                width="22"
                                height="22"
                                viewBox="0 0 22 22"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                style={{ flexShrink: 0 }}
                              >
                                <rect
                                  width="22"
                                  height="22"
                                  rx="5"
                                  fill="#C6203F"
                                />
                                <path
                                  d="M5.5 11.5L9 15L16.5 7"
                                  stroke="white"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span
                                className="t-paragraph-2-rg"
                                style={{ lineHeight: "1.5" }}
                              >
                                UDS Boot Loader software update capability
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "0.85rem",
                                border: "1px solid rgba(200,200,200,0.25)",
                                borderRadius: "10px",
                                padding: "1rem 1.25rem",
                                backgroundColor: "rgba(255,255,255,0.06)",
                              }}
                            >
                              <svg
                                width="22"
                                height="22"
                                viewBox="0 0 22 22"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                style={{ flexShrink: 0 }}
                              >
                                <rect
                                  width="22"
                                  height="22"
                                  rx="5"
                                  fill="#C6203F"
                                />
                                <path
                                  d="M5.5 11.5L9 15L16.5 7"
                                  stroke="white"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span
                                className="t-paragraph-2-rg"
                                style={{ lineHeight: "1.5" }}
                              >
                                Reverse polarity protection
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "0.85rem",
                                border: "1px solid rgba(200,200,200,0.25)",
                                borderRadius: "10px",
                                padding: "1rem 1.25rem",
                                backgroundColor: "rgba(255,255,255,0.06)",
                              }}
                            >
                              <svg
                                width="22"
                                height="22"
                                viewBox="0 0 22 22"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                style={{ flexShrink: 0 }}
                              >
                                <rect
                                  width="22"
                                  height="22"
                                  rx="5"
                                  fill="#C6203F"
                                />
                                <path
                                  d="M5.5 11.5L9 15L16.5 7"
                                  stroke="white"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span
                                className="t-paragraph-2-rg"
                                style={{ lineHeight: "1.5" }}
                              >
                                Clear and intuitive operator interface
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "0.85rem",
                                border: "1px solid rgba(200,200,200,0.25)",
                                borderRadius: "10px",
                                padding: "1rem 1.25rem",
                                backgroundColor: "rgba(255,255,255,0.06)",
                              }}
                            >
                              <svg
                                width="22"
                                height="22"
                                viewBox="0 0 22 22"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                style={{ flexShrink: 0 }}
                              >
                                <rect
                                  width="22"
                                  height="22"
                                  rx="5"
                                  fill="#C6203F"
                                />
                                <path
                                  d="M5.5 11.5L9 15L16.5 7"
                                  stroke="white"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span
                                className="t-paragraph-2-rg"
                                style={{ lineHeight: "1.5" }}
                              >
                                Water and dust-resistant design
                              </span>
                            </div>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "0.85rem",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "0.85rem",
                                border: "1px solid rgba(200,200,200,0.25)",
                                borderRadius: "10px",
                                padding: "1rem 1.25rem",
                                backgroundColor: "rgba(255,255,255,0.06)",
                              }}
                            >
                              <svg
                                width="22"
                                height="22"
                                viewBox="0 0 22 22"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                style={{ flexShrink: 0 }}
                              >
                                <rect
                                  width="22"
                                  height="22"
                                  rx="5"
                                  fill="#C6203F"
                                />
                                <path
                                  d="M5.5 11.5L9 15L16.5 7"
                                  stroke="white"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span
                                className="t-paragraph-2-rg"
                                style={{ lineHeight: "1.5" }}
                              >
                                5-inch monochrome EBN display
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "0.85rem",
                                border: "1px solid rgba(200,200,200,0.25)",
                                borderRadius: "10px",
                                padding: "1rem 1.25rem",
                                backgroundColor: "rgba(255,255,255,0.06)",
                              }}
                            >
                              <svg
                                width="22"
                                height="22"
                                viewBox="0 0 22 22"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                style={{ flexShrink: 0 }}
                              >
                                <rect
                                  width="22"
                                  height="22"
                                  rx="5"
                                  fill="#C6203F"
                                />
                                <path
                                  d="M5.5 11.5L9 15L16.5 7"
                                  stroke="white"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span
                                className="t-paragraph-2-rg"
                                style={{ lineHeight: "1.5" }}
                              >
                                24 digital input channels
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "0.85rem",
                                border: "1px solid rgba(200,200,200,0.25)",
                                borderRadius: "10px",
                                padding: "1rem 1.25rem",
                                backgroundColor: "rgba(255,255,255,0.06)",
                              }}
                            >
                              <svg
                                width="22"
                                height="22"
                                viewBox="0 0 22 22"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                style={{ flexShrink: 0 }}
                              >
                                <rect
                                  width="22"
                                  height="22"
                                  rx="5"
                                  fill="#C6203F"
                                />
                                <path
                                  d="M5.5 11.5L9 15L16.5 7"
                                  stroke="white"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span
                                className="t-paragraph-2-rg"
                                style={{ lineHeight: "1.5" }}
                              >
                                Integrated multi-tone buzzer
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "0.85rem",
                                border: "1px solid rgba(200,200,200,0.25)",
                                borderRadius: "10px",
                                padding: "1rem 1.25rem",
                                backgroundColor: "rgba(255,255,255,0.06)",
                              }}
                            >
                              <svg
                                width="22"
                                height="22"
                                viewBox="0 0 22 22"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                style={{ flexShrink: 0 }}
                              >
                                <rect
                                  width="22"
                                  height="22"
                                  rx="5"
                                  fill="#C6203F"
                                />
                                <path
                                  d="M5.5 11.5L9 15L16.5 7"
                                  stroke="white"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span
                                className="t-paragraph-2-rg"
                                style={{ lineHeight: "1.5" }}
                              >
                                Plug-and-play TE connector architecture
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "0.85rem",
                                border: "1px solid rgba(200,200,200,0.25)",
                                borderRadius: "10px",
                                padding: "1rem 1.25rem",
                                backgroundColor: "rgba(255,255,255,0.06)",
                              }}
                            >
                              <svg
                                width="22"
                                height="22"
                                viewBox="0 0 22 22"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                style={{ flexShrink: 0 }}
                              >
                                <rect
                                  width="22"
                                  height="22"
                                  rx="5"
                                  fill="#C6203F"
                                />
                                <path
                                  d="M5.5 11.5L9 15L16.5 7"
                                  stroke="white"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span
                                className="t-paragraph-2-rg"
                                style={{ lineHeight: "1.5" }}
                              >
                                EMC-compliant design
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "0.85rem",
                                border: "1px solid rgba(200,200,200,0.25)",
                                borderRadius: "10px",
                                padding: "1rem 1.25rem",
                                backgroundColor: "rgba(255,255,255,0.06)",
                              }}
                            >
                              <svg
                                width="22"
                                height="22"
                                viewBox="0 0 22 22"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                style={{ flexShrink: 0 }}
                              >
                                <rect
                                  width="22"
                                  height="22"
                                  rx="5"
                                  fill="#C6203F"
                                />
                                <path
                                  d="M5.5 11.5L9 15L16.5 7"
                                  stroke="white"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span
                                className="t-paragraph-2-rg"
                                style={{ lineHeight: "1.5" }}
                              >
                                Rugged construction for demanding environments
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "0.85rem",
                                border: "1px solid rgba(200,200,200,0.25)",
                                borderRadius: "10px",
                                padding: "1rem 1.25rem",
                                backgroundColor: "rgba(255,255,255,0.06)",
                              }}
                            >
                              <svg
                                width="22"
                                height="22"
                                viewBox="0 0 22 22"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                style={{ flexShrink: 0 }}
                              >
                                <rect
                                  width="22"
                                  height="22"
                                  rx="5"
                                  fill="#C6203F"
                                />
                                <path
                                  d="M5.5 11.5L9 15L16.5 7"
                                  stroke="white"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span
                                className="t-paragraph-2-rg"
                                style={{ lineHeight: "1.5" }}
                              >
                                Suitable for commercial, agricultural,
                                construction, mining, and off-highway vehicles
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="overview-right-bg" />
                      </div>

                      <div
                        id="why-us"
                        className="overview-right"
                        style={{ scrollMarginTop: "120px" }}
                      >
                        <div className="overview-heading">
                          <div className="label is-black">
                            <div className="icon-embed-custom w-embed" style={{ color: 'white' }}>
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
                                <circle
                                  cx="2"
                                  cy="2"
                                  r="2"
                                  fill="currentColor"
                                />
                              </svg>
                            </div>
                            <div className="t-label-1-rg text-weight-semibold" style={{ color: 'white' }}>
                              Why Us
                            </div>
                          </div>
                          <h2 className="t-heading-3-md">
                            Why Choose Indication Instruments for the L4A
                            Instrument Cluster?
                          </h2>
                        </div>
                        <div className="overview-content">
                          <div className="t-paragraph-2-rg"></div>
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
                              gridTemplateColumns:
                                "repeat(auto-fit, minmax(300px, 1fr))",
                              gap: "4rem",
                              borderTop: "1px solid rgba(200,200,200,0.25)",
                              padding: "4rem 0",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                                gap: "1.25rem",
                              }}
                            >
                              <div className="the-problem-item-number">
                                <div className="t-label-1-rg text-weight-semibold">
                                  01
                                </div>
                                <div className="corners is-number">
                                  <div className="corner is-top-left w-embed">
                                    <svg
                                      width="10"
                                      height="10"
                                      viewBox="0 0 10 10"
                                    >
                                      <path
                                        d="M10.5 1H3C1.89543 1 1 1.89543 1 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-top-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 1H8C9.10457 1 10 1.89543 10 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-left w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M10.5 10H3C1.89543 10 1 9.10457 1 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 10H8C9.10457 10 10 9.10457 10 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <h3
                                className="t-heading-6-rg text-weight-bold"
                                style={{ marginTop: "0.5rem" }}
                              >
                                Commercial & Heavy-Duty Design
                              </h3>
                              <p className="t-paragraph-3-rg">
                                Designed specifically for commercial and
                                heavy-duty vehicle applications, delivering
                                reliable operation across demanding industry
                                segments.
                              </p>
                            </div>

                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                                gap: "1.25rem",
                              }}
                            >
                              <div className="the-problem-item-number">
                                <div className="t-label-1-rg text-weight-semibold">
                                  02
                                </div>
                                <div className="corners is-number">
                                  <div className="corner is-top-left w-embed">
                                    <svg
                                      width="10"
                                      height="10"
                                      viewBox="0 0 10 10"
                                    >
                                      <path
                                        d="M10.5 1H3C1.89543 1 1 1.89543 1 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-top-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 1H8C9.10457 1 10 1.89543 10 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-left w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M10.5 10H3C1.89543 10 1 9.10457 1 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 10H8C9.10457 10 10 9.10457 10 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <h3
                                className="t-heading-6-rg text-weight-bold"
                                style={{ marginTop: "0.5rem" }}
                              >
                                Hybrid Precision Display
                              </h3>
                              <p className="t-paragraph-3-rg">
                                Combines precision analogue gauges with a
                                centralised digital display, providing a
                                seamless balance of traditional reliability and
                                modern data visibility.
                              </p>
                            </div>
                          </div>

                          <div
                            style={{
                              display: "grid",
                              gridTemplateColumns:
                                "repeat(auto-fit, minmax(300px, 1fr))",
                              gap: "4rem",
                              borderTop: "1px solid rgba(200,200,200,0.25)",
                              padding: "4rem 0",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                                gap: "1.25rem",
                              }}
                            >
                              <div className="the-problem-item-number">
                                <div className="t-label-1-rg text-weight-semibold">
                                  03
                                </div>
                                <div className="corners is-number">
                                  <div className="corner is-top-left w-embed">
                                    <svg
                                      width="10"
                                      height="10"
                                      viewBox="0 0 10 10"
                                    >
                                      <path
                                        d="M10.5 1H3C1.89543 1 1 1.89543 1 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-top-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 1H8C9.10457 1 10 1.89543 10 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-left w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M10.5 10H3C1.89543 10 1 9.10457 1 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 10H8C9.10457 10 10 9.10457 10 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <h3
                                className="t-heading-6-rg text-weight-bold"
                                style={{ marginTop: "0.5rem" }}
                              >
                                Sonceboz Stepper Motors
                              </h3>
                              <p className="t-paragraph-3-rg">
                                High-quality Sonceboz stepper motor technology
                                ensures smooth, accurate, and dependable gauge
                                readings under all conditions.
                              </p>
                            </div>

                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                                gap: "1.25rem",
                              }}
                            >
                              <div className="the-problem-item-number">
                                <div className="t-label-1-rg text-weight-semibold">
                                  04
                                </div>
                                <div className="corners is-number">
                                  <div className="corner is-top-left w-embed">
                                    <svg
                                      width="10"
                                      height="10"
                                      viewBox="0 0 10 10"
                                    >
                                      <path
                                        d="M10.5 1H3C1.89543 1 1 1.89543 1 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-top-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 1H8C9.10457 1 10 1.89543 10 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-left w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M10.5 10H3C1.89543 10 1 9.10457 1 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 10H8C9.10457 10 10 9.10457 10 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <h3
                                className="t-heading-6-rg text-weight-bold"
                                style={{ marginTop: "0.5rem" }}
                              >
                                Robust Communication
                              </h3>
                              <p className="t-paragraph-3-rg">
                                Reliable CAN Bus communication architecture
                                enables seamless integration and data exchange
                                with vehicle electronic control systems.
                              </p>
                            </div>
                          </div>

                          <div
                            style={{
                              display: "grid",
                              gridTemplateColumns:
                                "repeat(auto-fit, minmax(300px, 1fr))",
                              gap: "4rem",
                              borderTop: "1px solid rgba(200,200,200,0.25)",
                              padding: "4rem 0",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                                gap: "1.25rem",
                              }}
                            >
                              <div className="the-problem-item-number">
                                <div className="t-label-1-rg text-weight-semibold">
                                  05
                                </div>
                                <div className="corners is-number">
                                  <div className="corner is-top-left w-embed">
                                    <svg
                                      width="10"
                                      height="10"
                                      viewBox="0 0 10 10"
                                    >
                                      <path
                                        d="M10.5 1H3C1.89543 1 1 1.89543 1 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-top-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 1H8C9.10457 1 10 1.89543 10 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-left w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M10.5 10H3C1.89543 10 1 9.10457 1 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 10H8C9.10457 10 10 9.10457 10 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <h3
                                className="t-heading-6-rg text-weight-bold"
                                style={{ marginTop: "0.5rem" }}
                              >
                                Comprehensive Monitoring
                              </h3>
                              <p className="t-paragraph-3-rg">
                                Extensive analog and digital vehicle monitoring
                                capabilities provide operators with complete
                                visibility over critical system metrics.
                              </p>
                            </div>

                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                                gap: "1.25rem",
                              }}
                            >
                              <div className="the-problem-item-number">
                                <div className="t-label-1-rg text-weight-semibold">
                                  06
                                </div>
                                <div className="corners is-number">
                                  <div className="corner is-top-left w-embed">
                                    <svg
                                      width="10"
                                      height="10"
                                      viewBox="0 0 10 10"
                                    >
                                      <path
                                        d="M10.5 1H3C1.89543 1 1 1.89543 1 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-top-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 1H8C9.10457 1 10 1.89543 10 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-left w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M10.5 10H3C1.89543 10 1 9.10457 1 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 10H8C9.10457 10 10 9.10457 10 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <h3
                                className="t-heading-6-rg text-weight-bold"
                                style={{ marginTop: "0.5rem" }}
                              >
                                Audio Warning System
                              </h3>
                              <p className="t-paragraph-3-rg">
                                Integrated multi-tone audio warning system
                                instantly alerts operators to critical vehicle
                                conditions for enhanced safety.
                              </p>
                            </div>
                          </div>

                          <div
                            style={{
                              display: "grid",
                              gridTemplateColumns:
                                "repeat(auto-fit, minmax(300px, 1fr))",
                              gap: "4rem",
                              borderTop: "1px solid rgba(200,200,200,0.25)",
                              padding: "4rem 0",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                                gap: "1.25rem",
                              }}
                            >
                              <div className="the-problem-item-number">
                                <div className="t-label-1-rg text-weight-semibold">
                                  07
                                </div>
                                <div className="corners is-number">
                                  <div className="corner is-top-left w-embed">
                                    <svg
                                      width="10"
                                      height="10"
                                      viewBox="0 0 10 10"
                                    >
                                      <path
                                        d="M10.5 1H3C1.89543 1 1 1.89543 1 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-top-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 1H8C9.10457 1 10 1.89543 10 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-left w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M10.5 10H3C1.89543 10 1 9.10457 1 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 10H8C9.10457 10 10 9.10457 10 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <h3
                                className="t-heading-6-rg text-weight-bold"
                                style={{ marginTop: "0.5rem" }}
                              >
                                Future-Proof Firmware
                              </h3>
                              <p className="t-paragraph-3-rg">
                                Firmware upgrade support through UDS Boot Loader
                                allows for continuous feature enhancements and
                                software improvements over time.
                              </p>
                            </div>

                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                                gap: "1.25rem",
                              }}
                            >
                              <div className="the-problem-item-number">
                                <div className="t-label-1-rg text-weight-semibold">
                                  08
                                </div>
                                <div className="corners is-number">
                                  <div className="corner is-top-left w-embed">
                                    <svg
                                      width="10"
                                      height="10"
                                      viewBox="0 0 10 10"
                                    >
                                      <path
                                        d="M10.5 1H3C1.89543 1 1 1.89543 1 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-top-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 1H8C9.10457 1 10 1.89543 10 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-left w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M10.5 10H3C1.89543 10 1 9.10457 1 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 10H8C9.10457 10 10 9.10457 10 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <h3
                                className="t-heading-6-rg text-weight-bold"
                                style={{ marginTop: "0.5rem" }}
                              >
                                Simplified Integration
                              </h3>
                              <p className="t-paragraph-3-rg">
                                Plug-and-play installation utilizing a
                                standardized TE connector architecture
                                significantly simplifies vehicle integration and
                                assembly.
                              </p>
                            </div>
                          </div>

                          <div
                            style={{
                              display: "grid",
                              gridTemplateColumns:
                                "repeat(auto-fit, minmax(300px, 1fr))",
                              gap: "4rem",
                              borderTop: "1px solid rgba(200,200,200,0.25)",
                              padding: "4rem 0",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                                gap: "1.25rem",
                              }}
                            >
                              <div className="the-problem-item-number">
                                <div className="t-label-1-rg text-weight-semibold">
                                  09
                                </div>
                                <div className="corners is-number">
                                  <div className="corner is-top-left w-embed">
                                    <svg
                                      width="10"
                                      height="10"
                                      viewBox="0 0 10 10"
                                    >
                                      <path
                                        d="M10.5 1H3C1.89543 1 1 1.89543 1 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-top-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 1H8C9.10457 1 10 1.89543 10 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-left w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M10.5 10H3C1.89543 10 1 9.10457 1 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 10H8C9.10457 10 10 9.10457 10 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <h3
                                className="t-heading-6-rg text-weight-bold"
                                style={{ marginTop: "0.5rem" }}
                              >
                                Rugged Construction
                              </h3>
                              <p className="t-paragraph-3-rg">
                                Rugged, EMC-compliant construction provides
                                exceptional resistance to water, dust, and
                                electrical interference in harsh operating
                                environments.
                              </p>
                            </div>

                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                                gap: "1.25rem",
                              }}
                            >
                              <div className="the-problem-item-number">
                                <div className="t-label-1-rg text-weight-semibold">
                                  10
                                </div>
                                <div className="corners is-number">
                                  <div className="corner is-top-left w-embed">
                                    <svg
                                      width="10"
                                      height="10"
                                      viewBox="0 0 10 10"
                                    >
                                      <path
                                        d="M10.5 1H3C1.89543 1 1 1.89543 1 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-top-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 1H8C9.10457 1 10 1.89543 10 3V10.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-left w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M10.5 10H3C1.89543 10 1 9.10457 1 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                  <div className="corner is-bottom-right w-embed">
                                    <svg
                                      width="11"
                                      height="11"
                                      viewBox="0 0 11 11"
                                      fill="none"
                                    >
                                      <path
                                        d="M0.5 10H8C9.10457 10 10 9.10457 10 8V0.5"
                                        stroke="currentColor"
                                      />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              <h3
                                className="t-heading-6-rg text-weight-bold"
                                style={{ marginTop: "0.5rem" }}
                              >
                                Proven Expertise
                              </h3>
                              <p className="t-paragraph-3-rg">
                                Backed by Indication Instruments' decades of
                                global expertise in automotive and heavy-duty
                                vehicle instrumentation engineering.
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="overview-right-bg" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section
            data-theme="dark"
            className="cta-section"
            style={{
              backgroundColor: "#0C0C0C",
              marginBottom: "8rem",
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
                    .cta-grid-layout {
                      display: grid;
                      grid-template-columns: 1fr 1fr;
                      gap: 4rem;
                      align-items: start;
                    }
                    @media (max-width: 768px) {
                      .cta-grid-layout {
                        grid-template-columns: 1fr;
                      }
                    }
                  `,
                    }}
                  />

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
                            <div className="icon-embed-custom w-embed" style={{ color: 'white' }}>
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
                                <circle
                                  cx="2"
                                  cy="2"
                                  r="2"
                                  fill="currentColor"
                                />
                              </svg>
                            </div>
                            <div className="t-label-1-rg text-weight-semibold" style={{ color: 'white' }}>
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
                        Send us your information and we will email you the
                        technical documentation and pricing structure
                        immediately.
                      </p>

                      <div
                        style={{
                          marginTop: "2.5rem",
                          display: "flex",
                          flexDirection: "column",
                          gap: "1rem",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "1rem",
                            padding: "1.25rem 1.5rem",
                            border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: "10px",
                            background: "rgba(255,255,255,0.04)",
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
                        </div>

                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "1rem",
                            padding: "1.25rem 1.5rem",
                            border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: "10px",
                            background: "rgba(255,255,255,0.04)",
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
                        </div>
                      </div>
                    </div>

                    {/* Right side */}
                    <div
                      style={{
                        width: "100%",
                        maxWidth: "480px",
                        marginLeft: "auto",
                        flex: "none",
                        background: "#ffffff",
                        border: "1px solid rgba(0,0,0,0.08)",
                        borderRadius: "16px",
                        padding: "2.5rem",
                        boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
                      }}
                    >
                      <form
                        onSubmit={(e) => e.preventDefault()}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "1.25rem",
                        }}
                      >
                        <div>
                          <label
                            style={{
                              display: "block",
                              fontSize: "0.72rem",
                              letterSpacing: "0.14em",
                              textTransform: "uppercase",
                              color: "rgba(0,0,0,0.6)",
                              marginBottom: "6px",
                            }}
                          >
                            Full Name *
                          </label>
                          <input
                            type="text"
                            placeholder="Rithu"
                            required
                            style={{
                              width: "100%",
                              padding: "0.85rem 1rem",
                              borderRadius: "8px",
                              border: "1px solid rgba(0,0,0,0.15)",
                              background: "#f9f9f9",
                              color: "#000",
                              fontSize: "0.9rem",
                              fontFamily: "Inter, sans-serif",
                              outline: "none",
                            }}
                          />
                        </div>

                        <div>
                          <label
                            style={{
                              display: "block",
                              fontSize: "0.72rem",
                              letterSpacing: "0.14em",
                              textTransform: "uppercase",
                              color: "rgba(0,0,0,0.6)",
                              marginBottom: "6px",
                            }}
                          >
                            Email *
                          </label>
                          <input
                            type="email"
                            placeholder="rithu@example.com"
                            required
                            style={{
                              width: "100%",
                              padding: "0.85rem 1rem",
                              borderRadius: "8px",
                              border: "1px solid rgba(0,0,0,0.15)",
                              background: "#f9f9f9",
                              color: "#000",
                              fontSize: "0.9rem",
                              fontFamily: "Inter, sans-serif",
                              outline: "none",
                            }}
                          />
                        </div>

                        <div>
                          <label
                            style={{
                              display: "block",
                              fontSize: "0.72rem",
                              letterSpacing: "0.14em",
                              textTransform: "uppercase",
                              color: "rgba(0,0,0,0.6)",
                              marginBottom: "6px",
                            }}
                          >
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            placeholder="+91 9876543210"
                            style={{
                              width: "100%",
                              padding: "0.85rem 1rem",
                              borderRadius: "8px",
                              border: "1px solid rgba(0,0,0,0.15)",
                              background: "#f9f9f9",
                              color: "#000",
                              fontSize: "0.9rem",
                              fontFamily: "Inter, sans-serif",
                              outline: "none",
                            }}
                          />
                        </div>

                        <div>
                          <label
                            style={{
                              display: "block",
                              fontSize: "0.72rem",
                              letterSpacing: "0.14em",
                              textTransform: "uppercase",
                              color: "rgba(0,0,0,0.6)",
                              marginBottom: "6px",
                            }}
                          >
                            Message
                          </label>
                          <textarea
                            rows={4}
                            defaultValue="I would like to request the datasheet for L4A."
                            style={{
                              width: "100%",
                              padding: "0.85rem 1rem",
                              borderRadius: "8px",
                              border: "1px solid rgba(0,0,0,0.15)",
                              background: "#f9f9f9",
                              color: "#000",
                              fontSize: "0.9rem",
                              fontFamily: "Inter, sans-serif",
                              outline: "none",
                              resize: "vertical",
                              minHeight: "120px",
                            }}
                          ></textarea>
                        </div>

                        <button
                          type="submit"
                          style={{
                            width: "100%",
                            padding: "1rem",
                            background: "#C6203F",
                            color: "#fff",
                            border: "none",
                            borderRadius: "8px",
                            fontSize: "0.85rem",
                            fontWeight: 700,
                            letterSpacing: "0.15em",
                            textTransform: "uppercase",
                            cursor: "pointer",
                            marginTop: "0.5rem",
                          }}
                        >
                          Submit Request
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <div className="hide-embed-code w-embed w-script">
            <style
              dangerouslySetInnerHTML={{
                __html:
                  "\n.video-modal {\n  position: fixed;\n  inset: 0;\n  display: none;\n  justify-content: center;\n  align-items: center;\n  background: rgba(0,0,0,0.85);\n  z-index: 99999;\n}\n\n.video-modal.active {\n  display: flex;\n}\n\n.video-modal-content {\n  max-width: 90%;\n  max-height: 90%;\n  position: relative;\n}\n\n.video-modal-content video {\n  width: 100%;\n  height: auto;\n  border-radius: 8px;\n}\n\n.video-modal-close {\n  position: absolute;\n  top: 1rem;\n  right: 1rem;\n  font-size: 28px;\n\tz-index: 99999;\n  background: none;\n  border: none;\n  color: white;\n  cursor: pointer;\n}\n\n.video-modal-overlay {\n  position: absolute;\n  inset: 0;\n}\n\n",
              }}
            />
            <div id="video-modal" className="video-modal">
              <div className="video-modal-overlay" />
              <div className="video-modal-content">
                <button className="video-modal-close">
                  <svg
                    width={48}
                    height={48}
                    viewBox="0 0 48 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      width={48}
                      height={48}
                      rx={2}
                      fill="white"
                      fillOpacity="0.6"
                    />
                    <path
                      d="M27.1428 26.9521L20.8574 20.6667"
                      stroke="#0C0C0C"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M20.8572 26.9521L27.1426 20.6667"
                      stroke="#0C0C0C"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <video id="video-modal-player" controls autoPlay />
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
