import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "L4A | Indication Instruments",
  description: "OEM instrument cluster with 4 stepper motor gauges, monochrome EBN display, CAN 2.0B communication, 24 digital and 5 analog inputs, UDS bootloader support, multitone buzzer, and water/dust protection.",
};



export default function Page() {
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
                  '\n\n  .circle-bg-gradient {\n    position: absolute;\n    inset: 0;\n    pointer-events: none;\n    z-index: 10;\n    background-color: #f1f7f6;\n\n    /* Mniejszy środek maski */\n    -webkit-mask-image: radial-gradient(\n      circle at var(--mx, 50%) var(--my, 50%),\n      transparent 0%,\n      transparent 0%,\n      #f1f7f6 25%\n    );\n    mask-image: radial-gradient(\n      circle at var(--mx, 50%) var(--my, 50%),\n      transparent 0%,\n      transparent 0%,\n      #f1f7f6 25%\n    );\n\n    -webkit-mask-repeat: no-repeat;\n    mask-repeat: no-repeat;\n    -webkit-mask-size: 100% 100%;\n    mask-size: 100% 100%;\n  }\n\n  .split-chars {\n    display: inline-block;\n    color: var(--c-light-light-gray);\n    transition: color 0.4s ease-out;\n  }\n\n  .split-chars.show {\n    animation: var(--animation-name, color-transition) 0.5s forwards;\n  }\n\n  .the-solution-mobile-video video,\n  .automated-platform-item-middle-img.is-mobile video {\n    z-index: 999;\n  }\n\n  .w-nav-brand,\n  .btn-icon-content,\n  .btn-icon-content__bg,\n  .navbar14_dropdown-toggle,\n  .navbar14_link,\n  .navbar23_menu-dropdown {\n    transition: 0.15s;\n  }\n\n  .theme--dark .w-nav-brand {\n    color: var(--_primitives---opacity--c-black);\n  }\n\n  .theme--dark .navbar14_container .btn-icon-content,\n  .theme--dark .navbar14_container .btn-icon-content__bg {\n    background-color: var(--_primitives---opacity--c-black);\n    color: white;\n  }\n\n  .theme--dark .navbar14_dropdown-toggle,\n  .theme--dark .navbar14_link,\n  .theme--dark .button-block-19,\n  .theme--dark .navbar14_dropdown-link,\n  .theme--dark .navbar23_menu-dropdown {\n    color: var(--_primitives---opacity--c-black);\n    background-color: rgba(0, 0, 0, 0.08)\n  }\n\n\n  .theme--dark .navbar14_dropdown-toggle:hover,\n  .theme--dark .navbar14_link:hover,\n  .theme--dark .button-block-19:hover,\n  .theme--dark .navbar14_dropdown-link:hover {\n    color: var(--_primitives---opacity--c-black);\n    background-color: #C6203F;\n  }\n\n\n  .blog-posts-filters-category.w--current {\n    background-color: #C6203F;\n  }\n\n  .team-list-item-img-desc {\n    transition: 0.3s;\n  }\n\n  .is-active .team-list-item .team-list-item-img-desc {\n    opacity: 1;\n  }\n  .team-list-item-content-bottom,\n  .team-list-item-content-txt {\n    transition: 0.525s cubic-bezier(0.625, 0.05, 0, 1);\n  }\n\n  .is-active .team-list-item-content .team-list-item-content-txt {\n    color: var(--_primitives---opacity--c-black);\n  }\n\n  .is-active .team-list-item-content .team-list-item-content-bottom {\n    height: 100%;\n  }\n\n  .is-active .team-list-item-img-desc-wrapper {\n    z-index: 99;\n  }\n\n  .form_message-success-wrapper.hide-success {\n    display: none !important;\n  } \n\n  .navbar14_link.w--current {\n    background: #C6203F;\n    color: black;\n  }\n\n  .the-solution-content-item-inner.is-bullet:last-of-type {\n    border: none;\n  }\n\n  .cky-notice-btn-wrapper .cky-btn,\n  .cky-prefrence-btn-wrapper .cky-btn {\n    background-color: var(--_primitives---opacity--c-black) !important;\n    border-color: var(--_primitives---opacity--c-black) !important;\n  }\n\n  .cky-notice-btn-wrapper .cky-btn-customize {\n    background-color: transparent !important;\n    color: var(--_primitives---opacity--c-black) !important;\n  }\n\n  .cky-switch input[type="checkbox"]:checked {\n    background-color: var(--_primitives---opacity--c-black) !important;\n  }\n\n  .cky-btn-revisit-wrapper {\n    background-color: #C6203F !important;\n    color: var(--_primitives---opacity--c-black) !important;\n  }\n  .theme--dark .navbar14_dropdown-list.w--open a {\n    color: var(--_primitives---opacity--c-black);\n  }\n  .navbar14_dropdown-list.w--open a {\n    color: white;\n  }\n\n  @media screen and (max-width: 991px) {\n    .navbar14_dropdown-list.w--open a {\n      color: var(--_primitives---opacity--c-black);\n    }\n  }\n  #play-video {\n    display: none;\n  }\n  .blog-featured-item .blog-featured-item-image {\n    opacity: 1;\n    transition: opacity 0.3s ease;\n  }\n\n  .blog-featured-item:hover .blog-featured-item-image {\n    opacity: 0.8;\n  }\n\n  .blog-featured-item:hover h2 {\n    text-decoration: underline;\n  }\n\n  .blog-posts-item .blog-posts-item-img {\n    opacity: 1;\n    transition: opacity 0.3s ease;\n  }\n\n  .blog-posts-item:hover .blog-posts-item-img {\n    opacity: 0.8;\n  }\n\n  .blog-posts-item:hover .t-heading-6-rg{\n    text-decoration: underline;\n  }\n\n  .navbar14_dropdown-link:hover {\n    color: var(--_primitives---opacity--c-black) !important;\n  }\n  .navbar14_dropdown-link:hover + .navbar14_dropdown-toggle,\n  .navbar14_dropdown-link:hover + .navbar14_menu-dropdown{\n    color: var(--_primitives---opacity--c-black) !important;\n  }\n\n  @media screen and (min-width:992px) {\n    .navbar14_menu-dropdown:hover {\n      color: white !important;\n    }\n  }\n\n  @media screen and (max-width:991px) {\n    .navbar14_menu-dropdown:hover {\n      color: var(--_primitives---opacity--c-black) !important;\n    }\n  }\n\n  .navbar14_dropdown-link.w--current {\n    color: var(--_primitives---opacity--c-black) !important;\n  }\n  \n\n',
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
                        <div className="t-label-1-rg text-weight-semibold">Truck/Bus Cluster</div>
                      </div>
                      <h1
                        data-reveal="true"
                        className="t-heading-1-md text-wrap-balance"
                      >L4A<br /></h1>
                    </div>
                    <div
                      data-distance="-2em"
                      data-reveal-group
                      className="btn-group hide-tablet"
                    >
                      <a
                        href="../lets-talk"
                        className="btn-icon-link w-inline-block"
                      >
                        <div className="btn-icon-content">
                          <div className="btn-icon-content__mask">
                            <span
                              data-button-anim-target
                              className="btn-icon-content__text"
                            >
                              Request Datasheet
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
                <div className="t-paragraph-1-rg" style={{ marginTop: "25vh", width: "100%", textAlign: "left", position: "relative", zIndex: 10 }}>
                  Indication Instruments offers the L4A Instrument Cluster, a robust and intelligent vehicle instrumentation solution designed for commercial vehicles, agricultural machinery, construction equipment, mining vehicles, and off-highway applications. The L4A combines four high-precision Sonceboz stepper motor gauges with a centrally positioned 5-inch monochrome EBN display, providing operators with accurate vehicle information, system diagnostics, and warning notifications in a single integrated dashboard.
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
                      style={{ display: "none" }}
                    >
                    </div>
                    <div className="margin-top margin-24">
                      <a
                        href="../lets-talk"
                        className="btn-icon-link hide-desktop w-inline-block"
                      >
                        <div className="btn-icon-content">
                          <div className="btn-icon-content__mask">
                            <span
                              data-button-anim-target
                              className="btn-icon-content__text"
                            >
                              Talk to our Team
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
                <div className="padding-vertical padding-200 padding-mobile-48">
                  <div className="robot_component">
                    <div className="team-heading">
                      <div className="team-heading-left">
                        <div className="label is-black">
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
                            Overview
                          </div>
                        </div>
                        <h2 className="t-heading-3-md">
                          Product Overview
                        </h2>
                      </div>
                      <div className="team-heading-right">
                        <div className="t-paragraph-2-rg">
                          Our products are designed to streamline and automate
                          your biology lab with maximum efficiency.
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
                              <h3 className="t-heading-6-rg">Precision Gauges</h3>
                              <div className="t-paragraph-3-rg hide-tablet">
                                The indicationbot’s robotic arm executes a full
                                range of biological tasks with speed and
                                accuracy. It can extend outside the robot
                                enclosure to interact with other devices.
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
                            <div className="robot_grid-item-image-outer is-left">
                              <div className="t-paragraph-3-rg hide-desktop">
                                The indicationbot’s robotic arm executes a full
                                range of biological tasks with speed and
                                accuracy. It can extend outside the robot
                                enclosure to interact with other devices.
                              </div>
                              <div className="robot_grid-item-image-wrapper">
                                <img
                                  src="/assets/indicationbot-robotic-arm-lab-automation.avif"
                                  loading="eager"
                                  alt="Robotic arm within the indicationbot lab automation system"
                                  sizes="(max-width: 991px) 100vw, 858px"
                                  srcSet="https://assets/68e8e0e331c43752caa6f5a4/694904f06b01512f182d1400_3439c08f609aabb628a3df8fcc293f06_indicationbot-robotic-arm-lab-automation-p-500.avif 500w, https://assets/68e8e0e331c43752caa6f5a4/694904f06b01512f182d1400_3439c08f609aabb628a3df8fcc293f06_indicationbot-robotic-arm-lab-automation-p-800.avif 800w, https://assets/68e8e0e331c43752caa6f5a4/694904f06b01512f182d1400_3439c08f609aabb628a3df8fcc293f06_indicationbot-robotic-arm-lab-automation-p-1080.avif 1080w, https://assets/68e8e0e331c43752caa6f5a4/694904f06b01512f182d1400_3439c08f609aabb628a3df8fcc293f06_indicationbot-robotic-arm-lab-automation-p-1600.avif 1600w, https://assets/indicationbot-robotic-arm-lab-automation.avif 1810w"
                                  className="robot_grid-item-image"
                                />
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
                              <h3 className="t-heading-6-rg">Centralized Display</h3>
                              <div className="t-paragraph-3-rg hide-tablet">
                                Our industry-first tool-changing system lets the
                                indicationbot automatically swap tools in
                                seconds. No coding, calibration, or manual setup
                                required.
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
                            <div className="robot_grid-item-image-outer is-left">
                              <div className="t-paragraph-3-rg hide-desktop">
                                Our industry-first tool-changing system lets the
                                indicationbot automatically swap tools in
                                seconds. No coding, calibration, or manual setup
                                required.
                              </div>
                              <div className="robot_grid-item-image-wrapper">
                                <img
                                  src="/assets/tool-changer.webp"
                                  loading="eager"
                                  alt="Enclosed robotic tool changer with transparent panels and a mechanical arm inside for automated tool handling."
                                  sizes="(max-width: 991px) 100vw, 890px"
                                  srcSet="https://assets/68e8e0e331c43752caa6f5a4/6964d2e34af1841943d8f020_tool-changer-p-500.webp 500w, https://assets/68e8e0e331c43752caa6f5a4/6964d2e34af1841943d8f020_tool-changer-p-800.webp 800w, https://assets/68e8e0e331c43752caa6f5a4/6964d2e34af1841943d8f020_tool-changer-p-1080.webp 1080w, https://assets/68e8e0e331c43752caa6f5a4/6964d2e34af1841943d8f020_tool-changer-p-1600.webp 1600w, https://assets/tool-changer.webp 1810w"
                                  className="robot_grid-item-image"
                                />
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
                              <h3 className="t-heading-6-rg">CAN Bus Communication</h3>
                              <div className="t-paragraph-3-rg hide-tablet">
                                Biologists shouldn’t have to be roboticists too.
                                The indicationbot calibrates itself, its
                                labware, and even connected robots so you can
                                focus entirely on your research.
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
                            <div className="robot_grid-item-image-outer is-left">
                              <div className="t-paragraph-3-rg hide-desktop">
                                Biologists shouldn’t have to be roboticists too.
                                The indicationbot calibrates itself, its
                                labware, and even connected robots so you can
                                focus entirely on your research.
                              </div>
                              <div className="robot_grid-item-image-wrapper">
                                <img
                                  src="/assets/indicationbot-autocalibration-robotic-system.avif"
                                  loading="eager"
                                  alt="Indication robot performing automatic calibration to align tools and labware before execution"
                                  sizes="100vw"
                                  srcSet="https://assets/68e8e0e331c43752caa6f5a4/69490518c290d2303ceb6cfa_0890219866fcfc83e07f0aa6be0a1eba_indicationbot-autocalibration-robotic-system-p-500.avif 500w, https://assets/68e8e0e331c43752caa6f5a4/69490518c290d2303ceb6cfa_0890219866fcfc83e07f0aa6be0a1eba_indicationbot-autocalibration-robotic-system-p-800.avif 800w, https://assets/68e8e0e331c43752caa6f5a4/69490518c290d2303ceb6cfa_0890219866fcfc83e07f0aa6be0a1eba_indicationbot-autocalibration-robotic-system-p-1080.avif 1080w, https://assets/68e8e0e331c43752caa6f5a4/69490518c290d2303ceb6cfa_0890219866fcfc83e07f0aa6be0a1eba_indicationbot-autocalibration-robotic-system-p-1600.avif 1600w, https://assets/indicationbot-autocalibration-robotic-system.avif 1810w"
                                  className="robot_grid-item-image"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="robot_grid-middle" />
                      <div className="robot_grid-right">
                        <div className="robot_grid-item is-right">
                          <div className="robot_grid-item-content is-right">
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
                            <div className="robot_grid-item-right is-right">
                              <h3 className="t-heading-6-rg">Rugged & Resistant</h3>
                              <div className="t-paragraph-3-rg hide-tablet">
                                Link multiple indicationbots to expand capacity
                                and throughput. indicationbots automatically
                                recognize each other, calibrate their
                                connection, and can share materials across
                                robots without custom integration.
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
                                Link multiple indicationbots to expand capacity
                                and throughput. indicationbots automatically
                                recognize each other, calibrate their
                                connection, and can share materials across
                                robots without custom integration.
                              </div>
                              <div className="robot_grid-item-image-wrapper">
                                <img
                                  src="/assets/indicationbot-intermodularity-multi-robot-platform.avif"
                                  loading="eager"
                                  alt="Multiple indicationbots designed to connect and operate together"
                                  sizes="(max-width: 1279px) 100vw, 1174px"
                                  srcSet="https://assets/68e8e0e331c43752caa6f5a4/6949052a6504e287ef829a25_73bf40eeda233d8827b68c701a0c35f1_indicationbot-intermodularity-multi-robot-platform-p-500.avif 500w, https://assets/68e8e0e331c43752caa6f5a4/6949052a6504e287ef829a25_73bf40eeda233d8827b68c701a0c35f1_indicationbot-intermodularity-multi-robot-platform-p-800.avif 800w, https://assets/68e8e0e331c43752caa6f5a4/6949052a6504e287ef829a25_73bf40eeda233d8827b68c701a0c35f1_indicationbot-intermodularity-multi-robot-platform-p-1080.avif 1080w, https://assets/68e8e0e331c43752caa6f5a4/6949052a6504e287ef829a25_73bf40eeda233d8827b68c701a0c35f1_indicationbot-intermodularity-multi-robot-platform-p-1600.avif 1600w, https://assets/indicationbot-intermodularity-multi-robot-platform.avif 1810w"
                                  className="robot_grid-item-image"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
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
                              <h3 className="t-heading-6-rg">Easy Updates & Installation</h3>
                              <div className="t-paragraph-3-rg hide-tablet">
                                Sixteen powered deck slots compatible with
                                SBS/ANSI/SLAS labware. It’s ready for up to four
                                plates each, tip boxes, heat blocks, cooling
                                blocks, and other devices. Add a HEPA filter to
                                create a sterile environment.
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
                                Sixteen powered deck slots compatible with
                                SBS/ANSI/SLAS labware. It’s ready for up to four
                                plates each, tip boxes, heat blocks, cooling
                                blocks, and other devices. Add a HEPA filter to
                                create a sterile environment.
                              </div>
                              <div className="robot_grid-item-image-wrapper">
                                <img
                                  src="/assets/indicationbot-deck-system-hepa-filter.avif"
                                  loading="eager"
                                  alt="Deck system on the indicationbot platform with labware positioned for automated handling and optional HEPA filtration."
                                  sizes="(max-width: 846px) 100vw, 846px"
                                  srcSet="https://assets/68e8e0e331c43752caa6f5a4/6949054ff5796ad4cb44fc75_d701417dd8f907f9e248e3fde1162550_indicationbot-deck-system-hepa-filter-p-500.avif 500w, https://assets/68e8e0e331c43752caa6f5a4/6949054ff5796ad4cb44fc75_d701417dd8f907f9e248e3fde1162550_indicationbot-deck-system-hepa-filter-p-800.avif 800w, https://assets/68e8e0e331c43752caa6f5a4/6949054ff5796ad4cb44fc75_d701417dd8f907f9e248e3fde1162550_indicationbot-deck-system-hepa-filter-p-1080.avif 1080w, https://assets/68e8e0e331c43752caa6f5a4/6949054ff5796ad4cb44fc75_d701417dd8f907f9e248e3fde1162550_indicationbot-deck-system-hepa-filter-p-1600.avif 1600w, https://assets/indicationbot-deck-system-hepa-filter.avif 1810w"
                                  className="robot_grid-item-image"
                                />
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
                              <h3 className="t-heading-6-rg">Integrated Warning System</h3>
                              <div className="t-paragraph-3-rg hide-tablet">
                                Built-in cameras on the arm and enclosure let
                                you observe, record, and debug experiments from
                                anywhere.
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
                                Built-in cameras on the arm and enclosure let
                                you observe, record, and debug experiments from
                                anywhere.
                              </div>
                              <div className="robot_grid-item-image-wrapper">
                                <img
                                  src="/assets/indicationbot-cameras-monitoring-system.avif"
                                  loading="eager"
                                  alt="Cameras integrated into the indicationbot system to support experiment monitoring and remote observation."
                                  sizes="100vw"
                                  srcSet="https://assets/68e8e0e331c43752caa6f5a4/694905609de19a947a7ea9c1_dd265d36a8961ed340add1da769d39c3_indicationbot-cameras-monitoring-system-p-500.avif 500w, https://assets/68e8e0e331c43752caa6f5a4/694905609de19a947a7ea9c1_dd265d36a8961ed340add1da769d39c3_indicationbot-cameras-monitoring-system-p-800.avif 800w, https://assets/68e8e0e331c43752caa6f5a4/694905609de19a947a7ea9c1_dd265d36a8961ed340add1da769d39c3_indicationbot-cameras-monitoring-system-p-1080.avif 1080w, https://assets/68e8e0e331c43752caa6f5a4/694905609de19a947a7ea9c1_dd265d36a8961ed340add1da769d39c3_indicationbot-cameras-monitoring-system-p-1600.avif 1600w, https://assets/indicationbot-cameras-monitoring-system.avif 1810w"
                                  className="robot_grid-item-image"
                                />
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
          </section>
          
  <section className="tech-specs-section padding-global padding-section-large" style={{ backgroundColor: '#f9f9f9', color: '#0c0c0c' }}>
    <div className="container-large">
      <div className="margin-bottom margin-xlarge">
        <h2 className="t-heading-2-md">Technical Specifications</h2>
      </div>
      <div className="w-layout-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div style={{ padding: '1.5rem', border: '1px solid #e0e0e0', borderRadius: '8px' }}>
          <h3 className="t-heading-6-rg">Gauges</h3>
          <p className="t-paragraph-1-rg">4 Sonceboz stepper motor driven gauges</p>
        </div>
        <div style={{ padding: '1.5rem', border: '1px solid #e0e0e0', borderRadius: '8px' }}>
          <h3 className="t-heading-6-rg">Inputs</h3>
          <p className="t-paragraph-1-rg">24 Digital Inputs, 5 Analog Inputs</p>
        </div>
        <div style={{ padding: '1.5rem', border: '1px solid #e0e0e0', borderRadius: '8px' }}>
          <h3 className="t-heading-6-rg">Display</h3>
          <p className="t-paragraph-1-rg">100 mm × 75 mm Monochrome EBN Type 5</p>
        </div>
        <div style={{ padding: '1.5rem', border: '1px solid #e0e0e0', borderRadius: '8px' }}>
          <h3 className="t-heading-6-rg">Warning</h3>
          <p className="t-paragraph-1-rg">Multitone Buzzer</p>
        </div>
        <div style={{ padding: '1.5rem', border: '1px solid #e0e0e0', borderRadius: '8px' }}>
          <h3 className="t-heading-6-rg">Connectors</h3>
          <p className="t-paragraph-1-rg">32-pin & 26-pin TE connectors</p>
        </div>
        <div style={{ padding: '1.5rem', border: '1px solid #e0e0e0', borderRadius: '8px' }}>
          <h3 className="t-heading-6-rg">Protection</h3>
          <p className="t-paragraph-1-rg">Water & Dust Protection (ISO 9000 Part 16)</p>
        </div>
        <div style={{ padding: '1.5rem', border: '1px solid #e0e0e0', borderRadius: '8px' }}>
          <h3 className="t-heading-6-rg">Communication</h3>
          <p className="t-paragraph-1-rg">1 CAN 2.0B Channel</p>
        </div>
        <div style={{ padding: '1.5rem', border: '1px solid #e0e0e0', borderRadius: '8px' }}>
          <h3 className="t-heading-6-rg">Software Update</h3>
          <p className="t-paragraph-1-rg">UDS Boot Loader</p>
        </div>
      </div>
    </div>
  </section>

          
  <section className="about-section padding-global padding-section-large" style={{ backgroundColor: '#111', color: '#fff' }}>
    <div className="container-large">
      <div className="w-layout-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
        <div>
          <h2 className="t-heading-2-md margin-bottom margin-medium">Why Choose L4A</h2>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }} className="t-paragraph-1-rg">
            <li>Designed for commercial and heavy-duty vehicle applications</li>
            <li>Combines analogue gauges with centralized digital display</li>
            <li>High-quality Sonceboz stepper motor technology</li>
            <li>Reliable CAN Bus communication architecture</li>
            <li>Extensive analog & digital vehicle monitoring</li>
            <li>Integrated multi-tone warning system</li>
            <li>Firmware upgrade support via UDS Boot Loader</li>
            <li>Plug-and-play installation</li>
            <li>Rugged EMC-compliant construction</li>
            <li>Backed by Indication Instruments' automotive instrumentation expertise</li>
          </ul>
        </div>
        <div>
          <h2 className="t-heading-2-md margin-bottom margin-medium">Suitable For</h2>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }} className="t-paragraph-1-rg">
            <li>Commercial vehicles</li>
            <li>Agricultural machinery</li>
            <li>Construction equipment</li>
            <li>Mining vehicles</li>
            <li>Off-highway vehicles</li>
          </ul>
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
        
  <section className="datasheet-request-section padding-global padding-section-large" style={{ backgroundColor: '#fff', color: '#000' }}>
    <div className="container-large">
      <div className="w-layout-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
        <div>
          <h2 className="t-heading-2-md margin-bottom margin-medium">Request the Data Sheet</h2>
          <p className="t-paragraph-1-rg margin-bottom margin-large">Send your information and receive the technical documentation and pricing structure.</p>
          
          <div className="contact-info t-paragraph-1-rg">
            <p style={{ fontWeight: 'bold' }}>Email</p>
            <p className="margin-bottom margin-medium"><a href="mailto:sales@indicationinstruments.com" style={{ textDecoration: 'underline' }}>sales@indicationinstruments.com</a></p>
            
            <p style={{ fontWeight: 'bold' }}>Phone</p>
            <p>+91 9810607901</p>
          </div>
        </div>
        
        <div style={{ backgroundColor: '#f9f9f9', padding: '2rem', borderRadius: '12px', border: '1px solid #eee' }}>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Full Name</label>
              <input type="text" placeholder="John Doe" style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #ccc' }} required />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email</label>
              <input type="email" placeholder="john@example.com" style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #ccc' }} required />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Phone Number</label>
              <input type="tel" placeholder="+1 (555) 000-0000" style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #ccc' }} required />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Message</label>
              <textarea rows={4} defaultValue="I would like to request the datasheet for L4A." style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #ccc', resize: 'vertical' }} required></textarea>
            </div>
            <button type="button" style={{ backgroundColor: '#C6203F', color: 'white', padding: '1rem', borderRadius: '6px', fontWeight: '600', border: 'none', cursor: 'pointer', transition: 'background-color 0.2s' }}  >Request Datasheet</button>
          </form>
        </div>
      </div>
    </div>
  </section>
</main>
      </div>
    </>
  );
}
