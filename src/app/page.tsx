import React from "react";
import { FaqSection } from "@/components/FaqSection";

export default function Page() {
  return (
    <>
      <div className="page-wrapper navbar-on-page">
        <div className="global-styles">
          <div className="w-embed">
            <style
              dangerouslySetInnerHTML={{
                __html:
                  '\n  :root {\n    /* Allows \'auto\' to be used as an end result smoothly. */\n    interpolate-size: allow-keywords;\n  }\n  /* Allows for pseudo elements to be exactly sized */\n  ::before, ::after {\n    box-sizing: border-box;\n  }\n\n  /* Allows for text resizing in a field text area */\n  textarea { field-sizing: content; }\n\n  /* Ensure all elements inherit the color from its parent */\n  a,\n  .w-input,\n  .w-select,\n  .w-tab-link,\n  .w-nav-link,\n  .w-nav-brand,\n  .w-dropdown-btn,\n  .w-dropdown-toggle,\n  .w-slider-arrow-left,\n  .w-slider-arrow-right,\n  .w-dropdown-link {\n    color: inherit;\n    text-decoration: inherit;\n    font-size: inherit;\n  }\n\n  /* Focus state style for keyboard navigation for the focusable elements */\n  *[tabindex]:focus-visible,\n  input[type="file"]:focus-visible {\n    outline: 0.125rem solid #C6203F;\n    outline-offset: 0.125rem;\n  }\n\n  /* Get rid of top margin on first element in any rich text element */\n  .w-richtext > :not(div):first-child, .w-richtext > div:first-child > :first-child {\n    margin-top: 0 !important;\n  }\n\n  /* Get rid of bottom margin on last element in any rich text element */\n  .w-richtext>:last-child, .w-richtext ol li:last-child, .w-richtext ul li:last-child {\n    margin-bottom: 0 !important;\n  }\n\n  /* Prevent all click and hover interaction with an element */\n  .pointer-events-off {\n    pointer-events: none;\n  }\n\n  /* Enables all click and hover interaction with an element */\n  .pointer-events-on {\n    pointer-events: auto;\n  }\n\n  /* Create a class of .div-square which maintains a 1:1 dimension of a div */\n  .div-square::after {\n    content: "";\n    display: block;\n    padding-bottom: 100%;\n  }\n\n  /* Make sure containers never lose their center alignment */\n  .container-medium,.container-small, .container-large {\n    margin-right: auto !important;\n    margin-left: auto !important;\n  }\n\n\n  /* Apply "..." after 3 lines of text */\n  .text-style-3lines {\n    display: -webkit-box;\n    overflow: hidden;\n    -webkit-line-clamp: 3;\n    -webkit-box-orient: vertical;\n  }\n\n  /* Apply "..." after 2 lines of text */\n  .text-style-2lines {\n    display: -webkit-box;\n    overflow: hidden;\n    -webkit-line-clamp: 2;\n    -webkit-box-orient: vertical;\n  }\n\n  /* Adds inline flex display */\n  .display-inlineflex {\n    display: inline-flex;\n  }\n\n  /* These classes are never overwritten */\n  .hide {\n    display: none !important;\n  }\n\n  /* Remove default Webflow chevron from form select */\n  select{\n    -webkit-appearance:none;\n  }\n\n\n  @media screen and (max-width: 991px) {\n    .hide, .hide-tablet {\n      display: none !important;\n    }\n  }\n  @media screen and (max-width: 767px) {\n    .hide-mobile-landscape{\n      display: none !important;\n    }\n  }\n  @media screen and (max-width: 479px) {\n    .hide-mobile{\n      display: none !important;\n    }\n  }\n\n  .margin-0 {\n    margin: 0rem !important;\n  }\n\n  .padding-0 {\n    padding: 0rem !important;\n  }\n\n  .spacing-clean {\n    padding: 0rem !important;\n    margin: 0rem !important;\n  }\n\n  .margin-top {\n    margin-right: 0rem !important;\n    margin-bottom: 0rem !important;\n    margin-left: 0rem !important;\n  }\n\n  .padding-top {\n    padding-right: 0rem !important;\n    padding-bottom: 0rem !important;\n    padding-left: 0rem !important;\n  }\n\n  .margin-right {\n    margin-top: 0rem !important;\n    margin-bottom: 0rem !important;\n    margin-left: 0rem !important;\n  }\n\n  .padding-right {\n    padding-top: 0rem !important;\n    padding-bottom: 0rem !important;\n    padding-left: 0rem !important;\n  }\n\n  .margin-bottom {\n    margin-top: 0rem !important;\n    margin-right: 0rem !important;\n    margin-left: 0rem !important;\n  }\n\n  .padding-bottom {\n    padding-top: 0rem !important;\n    padding-right: 0rem !important;\n    padding-left: 0rem !important;\n  }\n\n  .margin-left {\n    margin-top: 0rem !important;\n    margin-right: 0rem !important;\n    margin-bottom: 0rem !important;\n  }\n\n  .padding-left {\n    padding-top: 0rem !important;\n    padding-right: 0rem !important;\n    padding-bottom: 0rem !important;\n  }\n\n  .margin-horizontal {\n    margin-top: 0rem !important;\n    margin-bottom: 0rem !important;\n  }\n\n  .padding-horizontal {\n    padding-top: 0rem !important;\n    padding-bottom: 0rem !important;\n  }\n\n  .margin-vertical {\n    margin-right: 0rem !important;\n    margin-left: 0rem !important;\n  }\n\n  .padding-vertical {\n    padding-right: 0rem !important;\n    padding-left: 0rem !important;\n  }\n\n  /* Apply "..." at 100% width */\n  .truncate-width { \n    width: 100%; \n    white-space: nowrap; \n    overflow: hidden; \n    text-overflow: ellipsis; \n  }\n  /* Removes native scrollbar */\n  .no-scrollbar {\n    -ms-overflow-style: none;\n    overflow: -moz-scrollbars-none; \n  }\n\n  .no-scrollbar::-webkit-scrollbar {\n    display: none;\n  }\n\n  .main-hero-bg-media {\n    --inset: 0px;\n    --radius: 0px;\n    clip-path: inset(var(--inset) var(--inset) var(--inset) var(--inset) round var(--radius));\n    -webkit-clip-path: inset(var(--inset) var(--inset) var(--inset) var(--inset) round var(--radius));\n    will-change: clip-path;\n  }\n\n  [animated-gradient="true"] {\n    display: inline-block;\n    background: white -webkit-gradient(linear, left top, right top,\n      from(white),\n      color-stop(0.5, #C6203F),\n      to(white)) 0 0 no-repeat;\n    background-image: linear-gradient(90deg, white 0%, #C6203F 50%, white 100%);\n    -webkit-background-clip: text;\n    background-clip: text;\n    -webkit-text-fill-color: transparent;\n    -webkit-background-size: 150px 100%;\n    background-size: 150px 100%;\n    -webkit-animation-name: shine;\n    -webkit-animation-duration: 4s;\n    -webkit-animation-iteration-count: infinite;\n    animation-name: shine;\n    animation-duration: 4s;\n    animation-iteration-count: infinite;\n    -webkit-animation-timing-function: ease-out;\n    animation-timing-function: ease-out;\n  }\n  @-webkit-keyframes shine {\n    0%, 10%   { background-position: -1000px 0; }\n    20%       { background-position:    0    0; }\n    100%      { background-position: 1000px  0; }\n  }\n  @keyframes shine {\n    0%, 10%   { background-position: -1000px 0; }\n    20%       { background-position:    0    0; }\n    100%      { background-position: 1000px  0; }\n  }\n\n  [animated-gradient-onceaa="true"] {\n    display: inline-block;\n    background: white -webkit-gradient(\n      linear, left top, right top,\n      from(white),\n      color-stop(0.5, #C6203F),\n      to(white)\n    ) 0 0 no-repeat;\n    background-image: linear-gradient(90deg, white 0%, #C6203F 50%, white 100%);\n    -webkit-background-clip: text;\n    background-clip: text;\n    -webkit-text-fill-color: transparent;\n    -webkit-background-size: 150px 100%;\n    background-size: 50% 100%;\n    animation-name: shine-2; /* ≡ƒöÑ nowa nazwa */\n    animation-duration: 4s;\n    animation-timing-function: ease-out;\n    animation-iteration-count: 1; /* Γ£à tylko raz */\n    animation-fill-mode: forwards; /* Γ£à zostaje na ko┼äcu */\n  }\n\n  @keyframes shine-2 {\n    0% {\n      background-position: -1000px 0;\n    }\n    100% {\n      background-position: 130% 0;\n    }\n  }\n\n  .heading-wrap {\n    overflow: hidden;\n    height: 0;\n  }\n\n  /*.heading-wrap:first-child {\n    height: auto;\n  }*/\n\n  .heading-wrap h1 {\n    transform: translateY(100%);\n    margin: 0;\n  }\n\n  .heading-wrap:first-child h1 {\n    transform: translateY(0); /* pierwszy bez animacji */\n  }\n',
              }}
            />
            \n{" "}
            <style
              dangerouslySetInnerHTML={{
                __html:
                  '\n\n  .the-problem-item {\n    position: relative;\n    backdrop-filter: blur(12px);\n    -webkit-backdrop-filter: blur(12px);\n    background: rgba(255, 255, 255, 0.4);\n    border: 1px solid rgba(12, 12, 12, 0.06);\n    clip-path: polygon(24px 0, 100% 0, 100% 100%, 0 100%, 0 24px);\n    overflow: hidden;\n  }\n\n  /* uko┼¢na ramka w ┼¢ci─Öciu */\n  .the-problem-item::before {\n    content: "";\n    position: absolute;\n    top: 0;\n    left: 0;\n    width: 40px;\n    height: 1px;\n    background: rgba(12, 12, 12, 0.06);\n    transform-origin: top left;\n    transform: translateY(24px) translateX(-2px) rotate(-45deg);\n    pointer-events: none;\n  }\n\n  /* Global attribute to easily control easing and timing of all targetted elements */\n  [data-button-anim-target]{\n    transition: transform 0.525s cubic-bezier(0.625, 0.05, 0, 1);\n  }\n\n  /* Fake a duplicate text element using text shadow without blur  */\n  /* We save the distance in a variable for easy use in the CSS animation */\n  .btn-icon-content__text{\n    --text-duplicate-distance: 1.5em;\n    text-shadow: 0px var(--text-duplicate-distance) currentColor;\n  }\n\n  /* Only apply hover animations if they are actually not supported */\n  @media (hover:hover) and (pointer:fine){\n\n    .btn-icon-link:hover .btn-icon-content__text{ transform: translate(0px, calc(-1 * var(--text-duplicate-distance))); }\n\n    .btn-icon-link:hover .btn-icon-icon__arrow{ transform: translate(200%, 0px); }\n\n    .btn-icon-link:hover .btn-icon-content__bg{ transform: translate(0px, 0%); }\n\n  }\n',
              }}
            />
            \n{" "}
            <style
              dangerouslySetInnerHTML={{
                __html:
                  '\n\n  .circle-bg-gradient {\n    position: absolute;\n    inset: 0;\n    pointer-events: none;\n    z-index: 10;\n    background-color: #f1f7f6;\n\n    /* Mniejszy ┼¢rodek maski */\n    -webkit-mask-image: radial-gradient(\n      circle at var(--mx, 50%) var(--my, 50%),\n      transparent 0%,\n      transparent 0%,\n      #f1f7f6 25%\n    );\n    mask-image: radial-gradient(\n      circle at var(--mx, 50%) var(--my, 50%),\n      transparent 0%,\n      transparent 0%,\n      #f1f7f6 25%\n    );\n\n    -webkit-mask-repeat: no-repeat;\n    mask-repeat: no-repeat;\n    -webkit-mask-size: 100% 100%;\n    mask-size: 100% 100%;\n  }\n\n  .split-chars {\n    display: inline-block;\n    color: var(--c-light-light-gray);\n    transition: color 0.4s ease-out;\n  }\n\n  .split-chars.show {\n    animation: var(--animation-name, color-transition) 0.5s forwards;\n  }\n\n  .the-solution-mobile-video video,\n  .automated-platform-item-middle-img.is-mobile video {\n    z-index: 999;\n  }\n\n  .w-nav-brand,\n  .btn-icon-content,\n  .btn-icon-content__bg,\n  .navbar14_dropdown-toggle,\n  .navbar14_link,\n  .navbar23_menu-dropdown {\n    transition: 0.15s;\n  }\n\n  .theme--dark .w-nav-brand {\n    color: var(--_primitives---opacity--c-black);\n  }\n\n  .theme--dark .navbar14_container .btn-icon-content,\n  .theme--dark .navbar14_container .btn-icon-content__bg {\n    background-color: var(--_primitives---opacity--c-black);\n    color: white;\n  }\n\n  .theme--dark .navbar14_dropdown-toggle,\n  .theme--dark .navbar14_link,\n  .theme--dark .button-block-19,\n  .theme--dark .navbar14_dropdown-link,\n  .theme--dark .navbar23_menu-dropdown {\n    color: var(--_primitives---opacity--c-black);\n    background-color: rgba(0, 0, 0, 0.08)\n  }\n\n\n  .theme--dark .navbar14_dropdown-toggle:hover,\n  .theme--dark .navbar14_link:hover,\n  .theme--dark .button-block-19:hover,\n  .theme--dark .navbar14_dropdown-link:hover {\n    color: var(--_primitives---opacity--c-black);\n    background-color: #C6203F;\n  }\n\n\n  .blog-posts-filters-category.w--current {\n    background-color: #C6203F;\n  }\n\n  .team-list-item-img-desc {\n    transition: 0.3s;\n  }\n\n  .is-active .team-list-item .team-list-item-img-desc {\n    opacity: 1;\n  }\n  .team-list-item-content-bottom,\n  .team-list-item-content-txt {\n    transition: 0.525s cubic-bezier(0.625, 0.05, 0, 1);\n  }\n\n  .is-active .team-list-item-content .team-list-item-content-txt {\n    color: var(--_primitives---opacity--c-black);\n  }\n\n  .is-active .team-list-item-content .team-list-item-content-bottom {\n    height: 100%;\n  }\n\n  .is-active .team-list-item-img-desc-wrapper {\n    z-index: 99;\n  }\n\n  .form_message-success-wrapper.hide-success {\n    display: none !important;\n  } \n\n  .navbar14_link.w--current {\n    background: #C6203F;\n    color: white !important;\n    padding: 0.5rem 1.2rem;\n    border-radius: 4px;\n    font-weight: 500;\n  }\n\n  .navbar14_link, .navbar14_dropdown-toggle {\n    color: #111111 !important;\n    font-weight: 500;\n  }\n\n  .the-solution-content-item-inner.is-bullet:last-of-type {\n    border: none;\n  }\n\n  .cky-notice-btn-wrapper .cky-btn,\n  .cky-prefrence-btn-wrapper .cky-btn {\n    background-color: var(--_primitives---opacity--c-black) !important;\n    border-color: var(--_primitives---opacity--c-black) !important;\n  }\n\n  .cky-notice-btn-wrapper .cky-btn-customize {\n    background-color: transparent !important;\n    color: var(--_primitives---opacity--c-black) !important;\n  }\n\n  .cky-switch input[type="checkbox"]:checked {\n    background-color: var(--_primitives---opacity--c-black) !important;\n  }\n\n  .cky-btn-revisit-wrapper {\n    background-color: #C6203F !important;\n    color: var(--_primitives---opacity--c-black) !important;\n  }\n  .theme--dark .navbar14_dropdown-list.w--open a {\n    color: var(--_primitives---opacity--c-black);\n  }\n  .navbar14_dropdown-list.w--open a {\n    color: white;\n  }\n\n  @media screen and (max-width: 991px) {\n    .navbar14_dropdown-list.w--open a {\n      color: var(--_primitives---opacity--c-black);\n    }\n  }\n  #play-video {\n    display: none;\n  }\n  .blog-featured-item .blog-featured-item-image {\n    opacity: 1;\n    transition: opacity 0.3s ease;\n  }\n\n  .blog-featured-item:hover .blog-featured-item-image {\n    opacity: 0.8;\n  }\n\n  .blog-featured-item:hover h2 {\n    text-decoration: underline;\n  }\n\n  .blog-posts-item .blog-posts-item-img {\n    opacity: 1;\n    transition: opacity 0.3s ease;\n  }\n\n  .blog-posts-item:hover .blog-posts-item-img {\n    opacity: 0.8;\n  }\n\n  .blog-posts-item:hover .t-heading-6-rg{\n    text-decoration: underline;\n  }\n\n  .navbar14_dropdown-link:hover {\n    color: var(--_primitives---opacity--c-black) !important;\n  }\n  .navbar14_dropdown-link:hover + .navbar14_dropdown-toggle,\n  .navbar14_dropdown-link:hover + .navbar14_menu-dropdown{\n    color: var(--_primitives---opacity--c-black) !important;\n  }\n\n  @media screen and (min-width:992px) {\n    .navbar14_menu-dropdown:hover {\n      color: white !important;\n    }\n  }\n\n  @media screen and (max-width:991px) {\n    .navbar14_menu-dropdown:hover {\n      color: var(--_primitives---opacity--c-black) !important;\n    }\n  }\n\n  .navbar14_dropdown-link.w--current {\n    color: var(--_primitives---opacity--c-black) !important;\n  }\n  \n\n',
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
        <div
          data-animation="default"
          data-reveal-group
          className="navbar14_component w-nav"
          style={{
            backgroundColor: "#ffffff",
            margin: 0,
            width: "100%",
            boxSizing: "border-box",
            color: "#111111",
            borderBottom: "1px solid rgba(0,0,0,0.05)",
            boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
            zIndex: 99999,
          }}
          data-easing2="ease"
          data-easing="ease"
          data-collapse="medium"
          data-w-id="2564de9d-aa3b-bdce-121f-50b4dfb3390f"
          role="banner"
          data-duration={400}
          data-distance="-2em"
        >
          <div
            className="navbar14_container"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
              paddingLeft: "2rem",
              paddingRight: "2rem",
            }}
          >
            <a
              href="/"
              aria-current="page"
              className="navbar14_logo-link w-nav-brand w--current"
            >
              <img
                src="/assets/indication/logo.png"
                loading="lazy"
                alt="Indication Instruments Logo"
                className="navbar14_logo"
                style={{
                  maxHeight: "60px",
                  width: "auto",
                  objectFit: "contain",
                }}
              />
            </a>
            <nav
              role="navigation"
              id="w-node-_2564de9d-aa3b-bdce-121f-50b4dfb33913-dfb3390f"
              className="navbar14_menu w-nav-menu"
            >
              <div className="navbar14_menu-link-wrapper">
                <div
                  className="navbar14_menu-links"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.5rem",
                  }}
                >
                  {" "}
                  <a
                    href="/"
                    aria-current="page"
                    className="navbar14_link w-nav-link w--current"
                  >
                    Home
                  </a>{" "}
                  <div
                    data-delay={0}
                    data-hover="false"
                    className="navbar14_menu-dropdown w-dropdown"
                  >
                    {" "}
                    <div className="navbar14_dropdown-toggle w-dropdown-toggle">
                      {" "}
                      <div>Products</div>{" "}
                      <div className="dropdown-chevron is-nav w-embed">
                        {" "}
                        <svg
                          width={7}
                          height={4}
                          viewBox="0 0 7 4"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          {" "}
                          <path
                            d="M3.49611 4L0.496094 -4.76995e-08L6.49609 4.76837e-07L3.49611 4Z"
                            fill="currentColor"
                          />{" "}
                        </svg>{" "}
                      </div>{" "}
                    </div>{" "}
                    <nav
                      className="navbar14_dropdown-list w-dropdown-list"
                      style={{
                        width: "max-content",
                        minWidth: "min(900px, 95vw)",
                        maxWidth: "95vw",
                        padding: "2rem",
                        left: "-200px",
                        backgroundColor: "#ffffff29",
                        color: "#ffffff",
                        borderRadius: "12px",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
                        backdropFilter: "saturate(180%) blur(1.5rem)",
                        WebkitBackdropFilter: "saturate(180%) blur(1.5rem)",
                      }}
                    >
                      {" "}
                      <div style={{ display: "flex", gap: "2rem" }}>
                        {" "}
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            flex: 1,
                            gap: "0.5rem",
                          }}
                        >
                          {" "}
                          <div
                            className="t-label-1-rg text-weight-semibold"
                            style={{
                              padding: "0 1rem",
                              marginBottom: "0.25rem",
                              textTransform: "uppercase",
                              fontSize: "11px",
                              letterSpacing: "1px",
                              opacity: 0.7,
                            }}
                          >
                            PRODUCTS
                          </div>{" "}
                          <a
                            href="/products/digital-displays"
                            className="navbar14_dropdown-link w-dropdown-link"
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            Digital Displays <span>&rarr;</span>
                          </a>{" "}
                          <a
                            href="/products/gauges"
                            className="navbar14_dropdown-link w-dropdown-link"
                          >
                            Gauges
                          </a>{" "}
                          <a
                            href="/products/instrument-clusters"
                            className="navbar14_dropdown-link w-dropdown-link"
                          >
                            Instrument Clusters
                          </a>{" "}
                          <a
                            href="/products/sensors-switches"
                            className="navbar14_dropdown-link w-dropdown-link"
                          >
                            Sensors &amp; Switches
                          </a>{" "}
                          <a
                            href="/products/all"
                            className="navbar14_dropdown-link w-dropdown-link"
                            style={{ marginTop: "0.5rem", fontWeight: "bold" }}
                          >
                            BROWSE ALL PRODUCTS &rarr;
                          </a>{" "}
                        </div>{" "}
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            flex: 1,
                            borderLeft: "1px solid rgba(255,255,255,0.2)",
                            paddingLeft: "2rem",
                            gap: "0.5rem",
                          }}
                        >
                          {" "}
                          <div
                            className="t-label-1-rg text-weight-semibold"
                            style={{
                              padding: "0 1rem",
                              marginBottom: "0.25rem",
                              textTransform: "uppercase",
                              fontSize: "11px",
                              letterSpacing: "1px",
                              opacity: 0.7,
                            }}
                          >
                            FAMILIES
                          </div>{" "}
                          <a
                            href="/families/all"
                            className="navbar14_dropdown-link w-dropdown-link"
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            All{" "}
                            <span style={{ opacity: 0.5, fontSize: "12px" }}>
                              21 models
                            </span>
                          </a>{" "}
                          <a
                            href="/families/made-in-usa"
                            className="navbar14_dropdown-link w-dropdown-link"
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            Made in USA (with SDK){" "}
                            <span style={{ opacity: 0.5, fontSize: "12px" }}>
                              12 models
                            </span>
                          </a>{" "}
                          <a
                            href="/families/non-touch"
                            className="navbar14_dropdown-link w-dropdown-link"
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            Non-Touch Screen{" "}
                            <span style={{ opacity: 0.5, fontSize: "12px" }}>
                              8 models
                            </span>
                          </a>{" "}
                          <a
                            href="/families/touch"
                            className="navbar14_dropdown-link w-dropdown-link"
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            Touch Screen{" "}
                            <span style={{ opacity: 0.5, fontSize: "12px" }}>
                              1 models
                            </span>
                          </a>{" "}
                        </div>{" "}
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            flex: 2,
                            borderLeft: "1px solid rgba(255,255,255,0.2)",
                            paddingLeft: "2rem",
                          }}
                        >
                          {" "}
                          <div
                            className="t-label-1-rg text-weight-semibold"
                            style={{
                              padding: "0 1rem",
                              marginBottom: "0.75rem",
                              textTransform: "uppercase",
                              fontSize: "11px",
                              letterSpacing: "1px",
                              opacity: 0.7,
                            }}
                          >
                            MODELS - MADE IN USA (WITH SDK)
                          </div>{" "}
                          <div
                            style={{
                              display: "grid",
                              gridTemplateColumns: "1fr 1fr",
                              gap: "0.5rem 1rem",
                            }}
                          >
                            {" "}
                            <a
                              href="/models/c3"
                              className="navbar14_dropdown-link w-dropdown-link"
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                fontSize: "14px",
                              }}
                            >
                              C3-3.5&quot; Color display
                            </a>{" "}
                            <a
                              href="/models/c3t"
                              className="navbar14_dropdown-link w-dropdown-link"
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                fontSize: "14px",
                              }}
                            >
                              C3t / C3l
                            </a>{" "}
                            <a
                              href="/models/c4-3"
                              className="navbar14_dropdown-link w-dropdown-link"
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                fontSize: "14px",
                              }}
                            >
                              C4.3
                            </a>{" "}
                            <a
                              href="/models/c7"
                              className="navbar14_dropdown-link w-dropdown-link"
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                fontSize: "14px",
                              }}
                            >
                              C7-7&quot; Resistive Touch
                            </a>{" "}
                            <a
                              href="/models/d7"
                              className="navbar14_dropdown-link w-dropdown-link"
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                fontSize: "14px",
                              }}
                            >
                              D7
                            </a>{" "}
                            <a
                              href="/models/m2-3"
                              className="navbar14_dropdown-link w-dropdown-link"
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                fontSize: "14px",
                              }}
                            >
                              M2.3
                            </a>{" "}
                            <a
                              href="/models/n5t"
                              className="navbar14_dropdown-link w-dropdown-link"
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                fontSize: "14px",
                              }}
                            >
                              N5T
                            </a>{" "}
                            <a
                              href="/models/r2s"
                              className="navbar14_dropdown-link w-dropdown-link"
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                fontSize: "14px",
                              }}
                            >
                              R2s - 2&quot; Round LCD
                            </a>{" "}
                            <a
                              href="/models/r3"
                              className="navbar14_dropdown-link w-dropdown-link"
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                fontSize: "14px",
                              }}
                            >
                              R3 - 3&quot; Round Touch
                            </a>{" "}
                            <a
                              href="/models/r3s"
                              className="navbar14_dropdown-link w-dropdown-link"
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                fontSize: "14px",
                              }}
                            >
                              R3s - 3&quot; Round 2.8&quot; LCD
                            </a>{" "}
                            <a
                              href="/models/t5"
                              className="navbar14_dropdown-link w-dropdown-link"
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                fontSize: "14px",
                              }}
                            >
                              T5 - 5&quot; PCAP Display
                            </a>{" "}
                            <a
                              href="/models/t7i"
                              className="navbar14_dropdown-link w-dropdown-link"
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                fontSize: "14px",
                              }}
                            >
                              T7i - 7&quot; PCAP Digital
                            </a>{" "}
                          </div>{" "}
                        </div>{" "}
                      </div>
                    </nav>{" "}
                  </div>{" "}
                  <div
                    data-delay={0}
                    data-hover="false"
                    className="navbar14_menu-dropdown w-dropdown"
                  >
                    {" "}
                    <div className="navbar14_dropdown-toggle w-dropdown-toggle">
                      {" "}
                      <div>Company</div>{" "}
                      <div className="dropdown-chevron is-nav w-embed">
                        {" "}
                        <svg
                          width={7}
                          height={4}
                          viewBox="0 0 7 4"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          {" "}
                          <path
                            d="M3.49611 4L0.496094 -4.76995e-08L6.49609 4.76837e-07L3.49611 4Z"
                            fill="currentColor"
                          />{" "}
                        </svg>{" "}
                      </div>{" "}
                    </div>{" "}
                    <nav
                      className="navbar14_dropdown-list w-dropdown-list"
                      style={{
                        width: "320px",
                        padding: "1rem",
                        backgroundColor: "#ffffff29",
                        color: "#ffffff",
                        borderRadius: "12px",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
                        backdropFilter: "saturate(180%) blur(1.5rem)",
                        WebkitBackdropFilter: "saturate(180%) blur(1.5rem)",
                      }}
                    >
                      {" "}
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "0.5rem",
                        }}
                      >
                        {" "}
                        <a
                          href="/company/profile"
                          className="navbar14_dropdown-link w-dropdown-link"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.2rem",
                          }}
                        >
                          {" "}
                          <span
                            style={{ fontWeight: "bold", color: "inherit" }}
                          >
                            Company Profile
                          </span>{" "}
                          <span style={{ fontSize: "12px", opacity: 0.6 }}>
                            Our story since 1976
                          </span>{" "}
                        </a>{" "}
                        <a
                          href="/company/markets"
                          className="navbar14_dropdown-link w-dropdown-link"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.2rem",
                          }}
                        >
                          {" "}
                          <span
                            style={{ fontWeight: "bold", color: "inherit" }}
                          >
                            Our Markets
                          </span>{" "}
                          <span style={{ fontSize: "12px", opacity: 0.6 }}>
                            Global footprint
                          </span>{" "}
                        </a>{" "}
                        <a
                          href="/company/returns"
                          className="navbar14_dropdown-link w-dropdown-link"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.2rem",
                          }}
                        >
                          {" "}
                          <span
                            style={{ fontWeight: "bold", color: "inherit" }}
                          >
                            Annual Returns
                          </span>{" "}
                          <span style={{ fontSize: "12px", opacity: 0.6 }}>
                            Financial reports
                          </span>{" "}
                        </a>{" "}
                        <a
                          href="/company/quality"
                          className="navbar14_dropdown-link w-dropdown-link"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.2rem",
                          }}
                        >
                          {" "}
                          <span
                            style={{ fontWeight: "bold", color: "inherit" }}
                          >
                            Quality &amp; Certifications
                          </span>{" "}
                          <span style={{ fontSize: "12px", opacity: 0.6 }}>
                            IATF 16949 - ISO 14001
                          </span>{" "}
                        </a>{" "}
                        <a
                          href="/company/catalogues"
                          className="navbar14_dropdown-link w-dropdown-link"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.2rem",
                          }}
                        >
                          {" "}
                          <span
                            style={{ fontWeight: "bold", color: "inherit" }}
                          >
                            Catalogues
                          </span>{" "}
                          <span style={{ fontSize: "12px", opacity: 0.6 }}>
                            Product catalogs and brochures
                          </span>{" "}
                        </a>{" "}
                        <a
                          href="/company/careers"
                          className="navbar14_dropdown-link w-dropdown-link"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.2rem",
                          }}
                        >
                          {" "}
                          <span
                            style={{ fontWeight: "bold", color: "inherit" }}
                          >
                            Careers
                          </span>{" "}
                          <span style={{ fontSize: "12px", opacity: 0.6 }}>
                            Open roles
                          </span>{" "}
                        </a>{" "}
                        <a
                          href="/blog"
                          className="navbar14_dropdown-link w-dropdown-link"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.2rem",
                          }}
                        >
                          {" "}
                          <span
                            style={{ fontWeight: "bold", color: "inherit" }}
                          >
                            Blogs
                          </span>{" "}
                          <span style={{ fontSize: "12px", opacity: 0.6 }}>
                            Latest news and insights
                          </span>{" "}
                        </a>{" "}
                      </div>
                    </nav>{" "}
                  </div>{" "}
                  <a href="/technology" className="navbar14_link w-nav-link">
                    Technology
                  </a>
                </div>
              </div>
            </nav>
            <div
              className="navbar14_button-wrapper hide-tablet"
              style={{ display: "flex", alignItems: "center" }}
            >
              <img
                src="/assets/indication/veethree-logo.png"
                alt="Veethree Logo"
                style={{
                  maxHeight: "28px",
                  width: "auto",
                  objectFit: "contain",
                }}
              />
            </div>
            <div className="navbar14_menu-button w-nav-button">
              <div className="menu-icon2">
                <div className="menu-icon2_line-top" />
                <div className="menu-icon2_line-middle">
                  <div className="menu-icon1_line-middle-inner" />
                </div>
                <div className="menu-icon2_line-bottom" />
              </div>
            </div>
          </div>
        </div>
        <main className="main-wrapper max-width-full">
          <section
            data-theme-trigger="top"
            data-theme="light"
            className="home-hero"
          >
            <div id="problem" className="hero-scroll-to" />
            <div className="home-hero-video-wrapper">
              <div className="home-hero_video-bg">
                <div className="main-hero-bg-cover" />
                <video
                  width="100%"
                  height="100%"
                  src="/assets/indication/indication%20video.mp4"
                  playsInline
                  autoPlay
                  muted
                  data-wf-ignore="true"
                  preload="auto"
                  data-object-fit="cover"
                  className="main-hero-bg-media-video w-background-video w-background-video-atom"
                />
              </div>
            </div>
            <div className="home-hero_component has-inset">
              <div className="home-hero_top padding-global padding-section-large">
                <div className="home-hero_row">
                  <div className="home-hero_heading">
                    <div className="hero-heading-wrapper">
                      <h1
                        data-once
                        data-reveal="true"
                        className="t-heading-1-md"
                      >
                        Engineering the Intelligence Behind Every Journey.
                      </h1>
                    </div>
                    <div
                      data-distance="-2em"
                      data-reveal-group
                      className="btn-group hide-tablet"
                      style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
                    >
                      <a
                        href="/products"
                        className="btn-icon-link w-inline-block"
                      >
                        <div className="btn-icon-content">
                          <div className="btn-icon-content__mask">
                            <span
                              data-button-anim-target
                              className="btn-icon-content__text"
                            >
                              Explore products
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
                      <a
                        href="/lets-talk"
                        className="btn-icon-link w-inline-block"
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
                  </div>
                </div>
                <div className="home-hero_row max-width-full">
                  <div className="home-hero_subtext padding-section-small">
                    <div
                      id="w-node-be8b1185-00f8-2cd1-7a66-4d3fa68f74d9-a68f749a"
                      className="home-hero_subtext-text padding-bottom"
                    >
                      <p
                        data-once
                        data-reveal="true"
                        className="t-paragraph-1-rg"
                      ></p>
                    </div>
                    <div
                      className="margin-top margin-24"
                      style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
                    >
                      <a
                        href="/products"
                        className="btn-icon-link hide-desktop w-inline-block"
                      >
                        <div className="btn-icon-content">
                          <div className="btn-icon-content__mask">
                            <span
                              data-button-anim-target
                              className="btn-icon-content__text"
                            >
                              Explore products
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
                      <a
                        href="/lets-talk"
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
                  </div>
                </div>
              </div>
              <div className="home-hero_bottom">
                <div className="home-hero_h2 padding-global padding-section-small"></div>
              </div>
            </div>
          </section>
          <div
            data-theme="light"
            className="automated-section"
            style={{ backgroundColor: "#f1f7f6" }}
          >
            <div className="padding-global">
              <div className="container-large">
                <div className="automated-component">
                  <div className="automated_header">
                    <div className="padding-global">
                      <div className="container-large">
                        <h2 data-reveal="true" className="t-heading-3-md">
                          Our Product Categories
                        </h2>
                      </div>
                    </div>
                  </div>
                  <div className="automated_item">
                    <div data-reveal="true" className="automated_item-left">
                      <h3 className="t-heading-3-md">Digital Displays</h3>
                      <p className="t-paragraph-2-rg">
                        Precision digital readouts and display solutions for
                        industrial and automotive applications.
                      </p>
                    </div>
                    <div
                      id="w-node-digital-displays"
                      className="automated_item-mid"
                    >
                      <div className="automated_mid-media-wrapper">
                        <div className="automated_mid-media w-embed">
                          <div
                            style={{ width: "100%", height: "100%" }}
                            className="w-background-video w-background-video-atom"
                          >
                            <img
                              data-slot="digital-displays"
                              src="/assets/product categories/digitaldisplays.webp"
                              alt="digital-displays"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="automated-item-right">
                      <div className="automated-platform-item-right-bullets">
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Touch Screen
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Non-Touch Screen
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Made in USA (with SDK)
                            </h3>
                          </div>
                        </div>
                      </div>
                      <a
                        href="/products"
                        className="btn-icon-link w-inline-block"
                      >
                        <div className="btn-icon-content is-medium is-grey">
                          <div className="btn-icon-content__mask">
                            <span
                              data-button-anim-target
                              className="btn-icon-content__text"
                            >
                              Explore Digital Displays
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
                            className="btn-icon-content__bg is-grey"
                          />
                        </div>
                      </a>
                    </div>
                  </div>
                  <div className="automated_border" />
                  <div className="automated_item">
                    <div data-reveal="true" className="automated_item-left">
                      <h3 className="t-heading-3-md">Instrument Clusters</h3>
                      <p className="t-paragraph-2-rg">
                        Fully integrated cluster solutions combining multiple
                        instruments into a single assembly.
                      </p>
                    </div>
                    <div
                      id="w-node-instrument-clusters"
                      className="automated_item-mid"
                    >
                      <div className="automated_mid-media-wrapper">
                        <div className="automated_mid-media is-2 w-embed">
                          <div
                            style={{ width: "100%", height: "100%" }}
                            className="w-background-video w-background-video-atom"
                          >
                            <img
                              data-slot="instrument-clusters"
                              src="/assets/product categories/instrumentcluster.jpg"
                              alt="instrument-clusters"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="automated-item-right">
                      <div className="automated-platform-item-right-bullets">
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Truck / Bus Cluster
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Tractor Cluster
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Construction Equipment Cluster
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              EV Cluster
                            </h3>
                          </div>
                        </div>
                      </div>
                      <a
                        href="/products"
                        className="btn-icon-link w-inline-block"
                      >
                        <div className="btn-icon-content is-medium is-grey">
                          <div className="btn-icon-content__mask">
                            <span
                              data-button-anim-target
                              className="btn-icon-content__text"
                            >
                              Explore Instrument Clusters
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
                            className="btn-icon-content__bg is-grey"
                          />
                        </div>
                      </a>
                    </div>
                  </div>
                  <div className="automated_border" />
                  <div className="automated_item">
                    <div data-reveal="true" className="automated_item-left">
                      <h3 className="t-heading-3-md">Gauges</h3>
                      <p className="t-paragraph-2-rg">
                        Reliable analogue and digital gauges for accurate
                        measurement across demanding environments.
                      </p>
                    </div>
                    <div id="w-node-gauges" className="automated_item-mid">
                      <div className="automated_mid-media-wrapper">
                        <div className="automated_mid-media is-3 w-embed">
                          <div
                            style={{ width: "100%", height: "100%" }}
                            className="w-background-video w-background-video-atom"
                          >
                            <img
                              data-slot="gauges"
                              src="/assets/product categories/gauges.webp"
                              alt="gauges"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="automated-item-right">
                      <div className="automated-platform-item-right-bullets">
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Electronic Gauges
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Electrical Gauges
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Mechanical Gauges
                            </h3>
                          </div>
                        </div>
                      </div>
                      <a
                        href="/products"
                        className="btn-icon-link w-inline-block"
                      >
                        <div className="btn-icon-content is-medium is-grey">
                          <div className="btn-icon-content__mask">
                            <span
                              data-button-anim-target
                              className="btn-icon-content__text"
                            >
                              Explore Gauges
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
                            className="btn-icon-content__bg is-grey"
                          />
                        </div>
                      </a>
                    </div>
                  </div>
                  <div className="automated_border" />
                  <div className="automated_item">
                    <div data-reveal="true" className="automated_item-left">
                      <h3 className="t-heading-3-md">Sensors &amp; Switches</h3>
                      <p className="t-paragraph-2-rg">
                        High-durability sensors and switches designed for
                        precise signal detection in harsh conditions.
                      </p>
                    </div>
                    <div
                      id="w-node-sensors-switches"
                      className="automated_item-mid"
                    >
                      <div className="automated_mid-media-wrapper">
                        <div className="automated_mid-media is-4 w-embed">
                          <div
                            style={{ width: "100%", height: "100%" }}
                            className="w-background-video w-background-video-atom"
                          >
                            <img
                              data-slot="sensors-switches"
                              src="/assets/product categories/sensor.png"
                              alt="sensors-switches"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="automated-item-right">
                      <div className="automated-platform-item-right-bullets">
                        <h4
                          className="t-heading-4-md"
                          style={{
                            marginTop: "1.5rem",
                            marginBottom: "0.5rem",
                          }}
                        >
                          Sensors
                        </h4>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Capacitive Fuel Level Sensors
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Reed Switch Fuel Level Sensors
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Adjustable Fuel Level Sensors
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Swing Arm Fuel Level Sensors
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Electronic (Piezoresistive) Pressure Sensors
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Resistive Pressure Sensors
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Temperature Sensors
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Speed Sensors (Contact Type & Non-Contact Type)
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
                            <div className="t-label-1-rg text-weight-semibold">
                              09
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              DEF Level Sensors
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
                            <div className="t-label-1-rg text-weight-semibold">
                              10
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              DEF Quality Sensors
                            </h3>
                          </div>
                        </div>
                        <h4
                          className="t-heading-4-md"
                          style={{
                            marginTop: "1.5rem",
                            marginBottom: "0.5rem",
                          }}
                        >
                          Switches
                        </h4>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
                            <div className="t-label-1-rg text-weight-semibold">
                              11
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Pressure Switches
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
                            <div className="t-label-1-rg text-weight-semibold">
                              12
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Temperature Warning Switches
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
                            <div className="t-label-1-rg text-weight-semibold">
                              13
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              Engine Oil Level Switches
                            </h3>
                          </div>
                        </div>
                        <div className="the-solution-content-item-inner is-bullet">
                          <div className="the-solution-content-item-number">
                            <div className="t-label-1-rg text-weight-semibold">
                              14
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
                          <div className="the-solution-content-item-content">
                            <h3 data-reveal="true" className="t-paragraph-2-rg">
                              EV Coolant Level Switches
                            </h3>
                          </div>
                        </div>
                      </div>
                      <a
                        href="/products"
                        className="btn-icon-link w-inline-block"
                      >
                        <div className="btn-icon-content is-medium is-grey">
                          <div className="btn-icon-content__mask">
                            <span
                              data-button-anim-target
                              className="btn-icon-content__text"
                            >
                              Explore Sensors &amp; Switches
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
                            className="btn-icon-content__bg is-grey"
                          />
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <section
            data-theme="dark"
            className="about-us-section"
            style={{ padding: "80px 0" }}
          >
            <div className="padding-global">
              <div className="container-large">
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2rem",
                    maxWidth: "800px",
                    margin: "0 auto",
                  }}
                >
                  {/* 1. Section label */}
                  <div className="label" style={{ alignSelf: "flex-start" }}>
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
                      ABOUT US
                    </div>
                  </div>

                  {/* 2. Heading */}
                  <h2 className="t-heading-2-md">
                    About Indication Instruments
                  </h2>

                  {/* 3. Tag row */}
                  <div
                    style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
                  >
                    <div className="label">
                      <div className="t-label-1-rg text-weight-semibold">
                        THREE GENERATIONS
                      </div>
                    </div>
                    <div className="label">
                      <div className="t-label-1-rg text-weight-semibold">
                        FIVE DECADES
                      </div>
                    </div>
                    <div className="label">
                      <div className="t-label-1-rg text-weight-semibold">
                        ONE FAMILY BUSINESS
                      </div>
                    </div>
                  </div>

                  {/* 4. Founded line */}
                  <p className="t-paragraph-2-rg text-weight-semibold">
                    Founded in 1976 by T.M. Lalani in Faridabad.
                  </p>

                  {/* 5. Body paragraph */}
                  <p className="t-paragraph-2-rg" style={{ opacity: 0.7 }}>
                    Indication Instruments has grown from a single facility into
                    a global force in manufacturing. As part of the Veethree
                    Group, we combine deep-rooted family business values with
                    cutting edge innovation to serve customers worldwide.
                  </p>

                  {/* 6. Subsidiary list */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "1rem",
                      marginTop: "1rem",
                    }}
                  >
                    <div className="the-solution-content-item-inner is-bullet">
                      <div
                        className="the-solution-content-item-number"
                        style={{
                          height: "32px",
                          width: "32px",
                          minWidth: "32px",
                        }}
                      >
                        <div className="t-label-1-rg text-weight-semibold">
                          01
                        </div>
                        <div className="corners is-number">
                          <div className="corner is-top-left w-embed">
                            <svg
                              width={10}
                              height={10}
                              viewBox="0 0 10 10"
                              fill="none"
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
                            >
                              <path
                                d="M0.5 10H8C9.10457 10 10 9.10457 10 8V0.5"
                                stroke="currentColor"
                              />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="the-solution-content-item-content">
                        <h3 className="t-paragraph-2-rg">
                          Veethree Electronics LLC · USA
                        </h3>
                      </div>
                    </div>

                    <div className="the-solution-content-item-inner is-bullet">
                      <div
                        className="the-solution-content-item-number"
                        style={{
                          height: "32px",
                          width: "32px",
                          minWidth: "32px",
                        }}
                      >
                        <div className="t-label-1-rg text-weight-semibold">
                          02
                        </div>
                        <div className="corners is-number">
                          <div className="corner is-top-left w-embed">
                            <svg
                              width={10}
                              height={10}
                              viewBox="0 0 10 10"
                              fill="none"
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
                            >
                              <path
                                d="M0.5 10H8C9.10457 10 10 9.10457 10 8V0.5"
                                stroke="currentColor"
                              />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="the-solution-content-item-content">
                        <h3 className="t-paragraph-2-rg">
                          Veethree Technologies Ltd · UK
                        </h3>
                      </div>
                    </div>

                    <div className="the-solution-content-item-inner is-bullet">
                      <div
                        className="the-solution-content-item-number"
                        style={{
                          height: "32px",
                          width: "32px",
                          minWidth: "32px",
                        }}
                      >
                        <div className="t-label-1-rg text-weight-semibold">
                          03
                        </div>
                        <div className="corners is-number">
                          <div className="corner is-top-left w-embed">
                            <svg
                              width={10}
                              height={10}
                              viewBox="0 0 10 10"
                              fill="none"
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
                            >
                              <path
                                d="M0.5 10H8C9.10457 10 10 9.10457 10 8V0.5"
                                stroke="currentColor"
                              />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="the-solution-content-item-content">
                        <h3 className="t-paragraph-2-rg">
                          Naugatuck Glass LLC · USA
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* 7. Leadership cards row */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(200px, 1fr))",
                      gap: "1.5rem",
                      marginTop: "2rem",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        overflow: "hidden",
                        borderRadius: "8px",
                        aspectRatio: "1/1",
                        backgroundColor: "#222",
                      }}
                    >
                      <img
                        data-slot="leadership-photo"
                        src="/assets/indication/tmlalani.png"
                        alt="T.M. Lalani"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          bottom: 0,
                          left: 0,
                          right: 0,
                          padding: "1.5rem",
                          background:
                            "linear-gradient(to top, rgba(0,0,0,0.9), transparent)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "0.25rem",
                        }}
                      >
                        <h4
                          className="t-heading-6-rg"
                          style={{ color: "#fff", margin: 0 }}
                        >
                          T.M. Lalani
                        </h4>
                        <p
                          className="t-label-1-rg text-weight-semibold"
                          style={{ color: "rgba(255,255,255,0.7)", margin: 0 }}
                        >
                          Founder
                        </p>
                      </div>
                    </div>

                    <div
                      style={{
                        position: "relative",
                        overflow: "hidden",
                        borderRadius: "8px",
                        aspectRatio: "1/1",
                        backgroundColor: "#222",
                      }}
                    >
                      <img
                        data-slot="leadership-photo"
                        src="/assets/indication/vishallalani.png"
                        alt="Vishal Lalani"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          bottom: 0,
                          left: 0,
                          right: 0,
                          padding: "1.5rem",
                          background:
                            "linear-gradient(to top, rgba(0,0,0,0.9), transparent)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "0.25rem",
                        }}
                      >
                        <h4
                          className="t-heading-6-rg"
                          style={{ color: "#fff", margin: 0 }}
                        >
                          Vishal Lalani
                        </h4>
                        <p
                          className="t-label-1-rg text-weight-semibold"
                          style={{ color: "rgba(255,255,255,0.7)", margin: 0 }}
                        >
                          Managing Director
                        </p>
                      </div>
                    </div>

                    <div
                      style={{
                        position: "relative",
                        overflow: "hidden",
                        borderRadius: "8px",
                        aspectRatio: "1/1",
                        backgroundColor: "#222",
                      }}
                    >
                      <img
                        data-slot="leadership-photo"
                        src="/assets/indication/akshat.jpg"
                        alt="Akshat Lalani"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          bottom: 0,
                          left: 0,
                          right: 0,
                          padding: "1.5rem",
                          background:
                            "linear-gradient(to top, rgba(0,0,0,0.9), transparent)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "0.25rem",
                        }}
                      >
                        <h4
                          className="t-heading-6-rg"
                          style={{ color: "#fff", margin: 0 }}
                        >
                          Akshat Lalani
                        </h4>
                        <p
                          className="t-label-1-rg text-weight-semibold"
                          style={{ color: "rgba(255,255,255,0.7)", margin: 0 }}
                        >
                          Director
                        </p>
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      marginTop: "4rem",
                      backgroundColor: "transparent",
                      color: "#0C0C0C",
                      padding: "3rem",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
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
                    <div>
                      <h3
                        className="t-heading-4-md"
                        style={{ marginBottom: "1rem" }}
                      >
                        A thousand-strong team. Black-box design, end-to-end.
                      </h3>
                      <p
                        className="t-paragraph-2-rg"
                        style={{ opacity: 0.78, margin: 0 }}
                      >
                        Over 1,000 employees including 100+ skilled engineers
                        specialising in black-box design &mdash; integrating
                        mechanical, hardware, software, graphic and styling
                        expertise under one roof. Rigorous environmental, EMC
                        and software testing ensure high reliability; customers
                        consistently rank our embedded software performance
                        above competitors.
                      </p>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns:
                            "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
                          borderTop: "1px dashed rgba(12,12,12,0.18)",
                          borderLeft: "1px dashed rgba(12,12,12,0.18)",
                          marginTop: "2rem",
                        }}
                      >
                        <div
                          style={{
                            minWidth: 0,
                            padding: "1.5rem",
                            borderRight: "1px dashed rgba(12,12,12,0.18)",
                            borderBottom: "1px dashed rgba(12,12,12,0.18)",
                          }}
                        >
                          <div
                            className="t-label-1-rg text-weight-semibold"
                            style={{ opacity: 0.55, marginBottom: "1rem" }}
                          >
                            01
                          </div>
                          <div
                            style={{
                              color: "#C6203F",
                              marginBottom: "0.25rem",
                              fontSize: "clamp(2rem, 5vw, 3.5rem)",
                              lineHeight: 1,
                              fontWeight: 600,
                              whiteSpace: "nowrap",
                            }}
                          >
                            200,000
                          </div>
                          <div
                            className="t-label-1-rg text-weight-semibold"
                            style={{
                              color: "#0C0C0C",
                              letterSpacing: "0.05em",
                            }}
                          >
                            SQ FT FACILITIES
                          </div>
                        </div>
                        <div
                          style={{
                            minWidth: 0,
                            padding: "1.5rem",
                            borderRight: "1px dashed rgba(12,12,12,0.18)",
                            borderBottom: "1px dashed rgba(12,12,12,0.18)",
                          }}
                        >
                          <div
                            className="t-label-1-rg text-weight-semibold"
                            style={{ opacity: 0.55, marginBottom: "1rem" }}
                          >
                            02
                          </div>
                          <div
                            style={{
                              color: "#C6203F",
                              marginBottom: "0.25rem",
                              fontSize: "clamp(2rem, 5vw, 3.5rem)",
                              lineHeight: 1,
                              fontWeight: 600,
                              whiteSpace: "nowrap",
                            }}
                          >
                            10M+
                          </div>
                          <div
                            className="t-label-1-rg text-weight-semibold"
                            style={{
                              color: "#0C0C0C",
                              letterSpacing: "0.05em",
                            }}
                          >
                            UNITS ANNUALLY
                          </div>
                        </div>
                        <div
                          style={{
                            minWidth: 0,
                            padding: "1.5rem",
                            borderRight: "1px dashed rgba(12,12,12,0.18)",
                            borderBottom: "1px dashed rgba(12,12,12,0.18)",
                          }}
                        >
                          <div
                            className="t-label-1-rg text-weight-semibold"
                            style={{ opacity: 0.55, marginBottom: "1rem" }}
                          >
                            03
                          </div>
                          <div
                            style={{
                              color: "#C6203F",
                              marginBottom: "0.25rem",
                              fontSize: "clamp(2rem, 5vw, 3.5rem)",
                              lineHeight: 1,
                              fontWeight: 600,
                              whiteSpace: "nowrap",
                            }}
                          >
                            IATF
                          </div>
                          <div
                            className="t-label-1-rg text-weight-semibold"
                            style={{
                              color: "#0C0C0C",
                              letterSpacing: "0.05em",
                            }}
                          >
                            16949 CERTIFIED
                          </div>
                        </div>
                        <div
                          style={{
                            minWidth: 0,
                            padding: "1.5rem",
                            borderRight: "1px dashed rgba(12,12,12,0.18)",
                            borderBottom: "1px dashed rgba(12,12,12,0.18)",
                          }}
                        >
                          <div
                            className="t-label-1-rg text-weight-semibold"
                            style={{ opacity: 0.55, marginBottom: "1rem" }}
                          >
                            04
                          </div>
                          <div
                            style={{
                              color: "#C6203F",
                              marginBottom: "0.25rem",
                              fontSize: "clamp(2rem, 5vw, 3.5rem)",
                              lineHeight: 1,
                              fontWeight: 600,
                              whiteSpace: "nowrap",
                            }}
                          >
                            40+
                          </div>
                          <div
                            className="t-label-1-rg text-weight-semibold"
                            style={{
                              color: "#0C0C0C",
                              letterSpacing: "0.05em",
                            }}
                          >
                            YEARS OF J1939
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section
            id="the-problem"
            data-theme="dark"
            data-theme-trigger="top"
            className="problem-section"
            style={{ paddingTop: "2rem" }}
          >
            <div className="padding-global" style={{ paddingBottom: "5rem" }}>
              <div className="container-large">
                <div className="the-problem_component">
                  <div className="the-problem-heading">
                    <div className="label">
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
                        OUR VALUES
                      </div>
                    </div>
                    <div className="max-width-768">
                      <h2 data-reveal="true" className="t-heading-2-md">
                        Ethical practice. Recognised as a top employer for
                        women.{" "}
                      </h2>
                      <p
                        className="t-paragraph-2-rg"
                        style={{ marginTop: "1rem" }}
                      >
                        We are committed to ethical practices across our entire
                        operation. Promoting diversity is a core priority, which
                        is why we are proud to be a top employer for women.
                        Sustainability guides our manufacturing processes to
                        minimise our environmental impact, ensuring that we
                        build long-term partnerships based on trust,
                        responsibility, and mutual respect.
                      </p>
                    </div>
                  </div>
                  <div className="problem_grid">
                    <div className="the-problem-grid-left">
                      <div className="the-problem-item">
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
                        <div className="the-problem-item-heading">
                          <h3
                            data-reveal="true"
                            className="t-heading-6-rg t-heading-4-rg-mobile"
                          >
                            Ethics & integrity
                          </h3>
                          <p data-reveal="true" className="t-paragraph-2-rg">
                            We conduct our business with the highest standards
                            of integrity, ensuring transparency and honesty in
                            all our partnerships.
                          </p>
                        </div>
                      </div>
                      <div className="the-problem-item">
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
                        <div className="the-problem-item-heading">
                          <h3
                            data-reveal="true"
                            className="t-heading-6-rg t-heading-4-rg-mobile"
                          >
                            Diversity & inclusion
                          </h3>
                          <p data-reveal="true" className="t-paragraph-2-rg">
                            A diverse workforce drives innovation. We foster an
                            inclusive environment and are proud to be recognized
                            as a leading employer for women.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div
                      id="w-node-_8216e287-e7f8-cc26-be2c-b6b56e248a72-caa6f6a2"
                      className="problem_grid-center"
                    >
                      <div className="the-problem-video-wrapper">
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                          className="the-problem-video-wrapper-image"
                        >
                          <source
                            src="/assets/indication/smtline.webm"
                            type="video/webm"
                          />
                        </video>
                        <div className="corners">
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
                                stroke="#0C0C0C"
                              />
                            </svg>
                          </div>
                        </div>
                        <div className="the-problem-video-wrapper-video">
                          <div className="video-cover w-embed">
                            <div
                              style={{ width: "100%", height: "100%" }}
                              className="video-cover"
                              data-video="playpause"
                            >
                              <video
                                playsInline
                                loop
                                autoPlay
                                muted
                                data-wf-ignore="true"
                                data-object-fit="cover"
                              >
                                <source
                                  src="/assets/indication/smtline.webm"
                                  type="video/webm"
                                />
                                <source
                                  src="/assets/indication/smtline - Trim.mp4"
                                  type="video/mp4"
                                />
                              </video>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="the-problem-grid-right">
                      <div className="the-problem-item">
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
                        <div className="the-problem-item-heading">
                          <h3
                            data-reveal="true"
                            className="t-heading-6-rg t-heading-4-rg-mobile"
                          >
                            Long-term partnerships
                          </h3>
                          <p data-reveal="true" className="t-paragraph-2-rg">
                            Our relationships are built to last. We focus on
                            mutual growth, reliability, and delivering
                            consistent value to our global clients.
                          </p>
                        </div>
                      </div>
                      <div className="the-problem-item">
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
                        <div className="the-problem-item-heading">
                          <h3
                            data-reveal="true"
                            className="t-heading-6-rg t-heading-4-rg-mobile"
                          >
                            Sustainability
                          </h3>
                          <p data-reveal="true" className="t-paragraph-2-rg">
                            We integrate sustainable practices into our
                            manufacturing to minimize environmental impact and
                            promote a greener future.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="solution-section">
            <div className="solution_component">
              <div data-theme="light" className="solution_content">
                <div className="solution_content-left">
                  <div className="solution_left-sticky">
                    <div className="padding-global">
                      <div className="container-large">
                        <div className="solution_header">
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
                                <circle
                                  cx={2}
                                  cy={2}
                                  r={2}
                                  fill="currentColor"
                                />
                              </svg>
                            </div>
                            <div className="t-label-1-rg text-weight-semibold">
                              CAPABILITIES
                            </div>
                          </div>
                          <h2 data-reveal="true" className="t-heading-1-md">
                            We engineer the future of industrial performance
                          </h2>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="solution_content-right">
                  <div className="padding-global">
                    <div className="solution_items-wrapper">
                      <div style={{ marginTop: "3rem" }}></div>
                      <div
                        className="solution_content-item"
                        style={{
                          width: "100%",
                          backgroundColor: "#ffffff",
                          overflow: "hidden",
                          borderRadius: "16px",
                        }}
                      >
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(3, 1fr)",
                          }}
                        >
                          <div
                            style={{
                              padding: "3rem 1.5rem",
                              textAlign: "center",
                              borderRight: "1px dashed rgba(0,0,0,0.1)",
                              borderBottom: "1px dashed rgba(0,0,0,0.1)",
                            }}
                          >
                            <h3
                              className="t-heading-3-md"
                              style={{
                                color: "#C6203F",
                                marginBottom: "0.5rem",
                                fontWeight: "700",
                              }}
                            >
                              1976
                            </h3>
                            <p
                              className="t-paragraph-3-rg"
                              style={{
                                color: "#C6203F",
                                opacity: 0.8,
                                lineHeight: "1.4",
                                margin: 0,
                              }}
                            >
                              Founded by
                              <br />
                              T.M. Lalani
                            </p>
                          </div>
                          <div
                            style={{
                              padding: "3rem 1.5rem",
                              textAlign: "center",
                              borderRight: "1px dashed rgba(0,0,0,0.1)",
                              borderBottom: "1px dashed rgba(0,0,0,0.1)",
                            }}
                          >
                            <h3
                              className="t-heading-3-md"
                              style={{
                                color: "#C6203F",
                                marginBottom: "0.5rem",
                                fontWeight: "700",
                              }}
                            >
                              50+
                            </h3>
                            <p
                              className="t-paragraph-3-rg"
                              style={{
                                color: "#C6203F",
                                opacity: 0.8,
                                lineHeight: "1.4",
                                margin: 0,
                              }}
                            >
                              Countries
                              <br />
                              served
                            </p>
                          </div>
                          <div
                            style={{
                              padding: "3rem 1.5rem",
                              textAlign: "center",
                              borderBottom: "1px dashed rgba(0,0,0,0.1)",
                            }}
                          >
                            <h3
                              className="t-heading-3-md"
                              style={{
                                color: "#C6203F",
                                marginBottom: "0.5rem",
                                fontWeight: "700",
                              }}
                            >
                              6
                            </h3>
                            <p
                              className="t-paragraph-3-rg"
                              style={{
                                color: "#C6203F",
                                opacity: 0.8,
                                lineHeight: "1.4",
                                margin: 0,
                              }}
                            >
                              Continents
                              <br />
                              reached
                            </p>
                          </div>
                          <div
                            style={{
                              padding: "3rem 1.5rem",
                              textAlign: "center",
                              borderRight: "1px dashed rgba(0,0,0,0.1)",
                              borderBottom: "none",
                            }}
                          >
                            <h3
                              className="t-heading-3-md"
                              style={{
                                color: "#C6203F",
                                marginBottom: "0.5rem",
                                fontWeight: "700",
                              }}
                            >
                              1,000+
                            </h3>
                            <p
                              className="t-paragraph-3-rg"
                              style={{
                                color: "#C6203F",
                                opacity: 0.8,
                                lineHeight: "1.4",
                                margin: 0,
                              }}
                            >
                              Employees
                              <br />
                              company-wide
                            </p>
                          </div>
                          <div
                            style={{
                              padding: "3rem 1.5rem",
                              textAlign: "center",
                              borderRight: "1px dashed rgba(0,0,0,0.1)",
                              borderBottom: "none",
                            }}
                          >
                            <h3
                              className="t-heading-3-md"
                              style={{
                                color: "#C6203F",
                                marginBottom: "0.5rem",
                                fontWeight: "700",
                              }}
                            >
                              10M+
                            </h3>
                            <p
                              className="t-paragraph-3-rg"
                              style={{
                                color: "#C6203F",
                                opacity: 0.8,
                                lineHeight: "1.4",
                                margin: 0,
                              }}
                            >
                              Units shipped
                              <br />
                              per year
                            </p>
                          </div>
                          <div
                            style={{
                              padding: "3rem 1.5rem",
                              textAlign: "center",
                            }}
                          >
                            <h3
                              className="t-heading-3-md"
                              style={{
                                color: "#C6203F",
                                marginBottom: "0.5rem",
                                fontWeight: "700",
                              }}
                            >
                              200K
                            </h3>
                            <p
                              className="t-paragraph-3-rg"
                              style={{
                                color: "#C6203F",
                                opacity: 0.8,
                                lineHeight: "1.4",
                                margin: 0,
                              }}
                            >
                              Sq ft of
                              <br />
                              facilities
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="solution_content-item" style={{ width: "100%" }}>
                        <a href="#" className="btn-icon-link w-inline-block">
                          <div className="btn-icon-content is-medium">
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
                              className="btn-icon-content__bg"
                            />
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div data-theme="dark" className="solution_trigger" />
              <div className="solution_video-transition">
                <div className="solution_video-scale">
                  <div className="solution_video-scale-wrapper">
                    <div className="solution_video-text">
                      <p className="t-heading-3-md no-shrink">
                        Engineering Precision.
                      </p>
                    </div>
                    <div className="solution_video-text is-right">
                      <p className="t-heading-3-md no-shrink">
                        Driving Reliability.
                      </p>
                    </div>
                    <div className="solution_video">
                      <div className="solution_video-video w-embed">
                        <div
                          style={{
                            width: "100%",
                            height: "100%",
                            position: "relative",
                            zIndex: 1,
                          }}
                          className="w-background-video w-background-video-atom"
                        >
                          <video
                            playsInline
                            loop
                            autoPlay
                            muted
                            data-wf-ignore="true"
                            data-object-fit="cover"
                          >
                            <source
                              src="/assets/indication/building video.mp4"
                              type="video/mp4"
                              data-wf-ignore="true"
                            />
                          </video>
                        </div>
                      </div>
                      <div className="solution_video-overlay" />
                    </div>
                  </div>
                  <div className="circle-bg-wrapper">
                    <div className="circle-bg-gradient" />
                    <div className="circle-bg w-embed">
                      <svg
                        viewBox="0 0 1496 992"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <mask id="path-1-inside-1_3768_40986" fill="white">
                          <path d="M117.254 58.4715C117.254 90.7645 91.0058 116.943 58.627 116.943C26.2482 116.943 0 90.7645 0 58.4715C0 26.1786 26.2482 0 58.627 0C91.0058 0 117.254 26.1786 117.254 58.4715Z" />
                          <path d="M242.595 58.4715C242.595 90.7645 216.346 116.943 183.968 116.943C151.589 116.943 125.341 90.7645 125.341 58.4715C125.341 26.1786 151.589 0 183.968 0C216.346 0 242.595 26.1786 242.595 58.4715Z" />
                          <path d="M367.935 58.4715C367.935 90.7645 341.687 116.943 309.308 116.943C276.929 116.943 250.681 90.7645 250.681 58.4715C250.681 26.1786 276.929 0 309.308 0C341.687 0 367.935 26.1786 367.935 58.4715Z" />
                          <path d="M493.276 58.4715C493.276 90.7645 467.027 116.943 434.649 116.943C402.27 116.943 376.022 90.7645 376.022 58.4715C376.022 26.1786 402.27 0 434.649 0C467.027 0 493.276 26.1786 493.276 58.4715Z" />
                          <path d="M618.616 58.4715C618.616 90.7645 592.368 116.943 559.989 116.943C527.61 116.943 501.362 90.7645 501.362 58.4715C501.362 26.1786 527.61 0 559.989 0C592.368 0 618.616 26.1786 618.616 58.4715Z" />
                          <path d="M743.957 58.4715C743.957 90.7645 717.709 116.943 685.33 116.943C652.951 116.943 626.703 90.7645 626.703 58.4715C626.703 26.1786 652.951 0 685.33 0C717.709 0 743.957 26.1786 743.957 58.4715Z" />
                          <path d="M869.297 58.4715C869.297 90.7645 843.049 116.943 810.67 116.943C778.291 116.943 752.043 90.7645 752.043 58.4715C752.043 26.1786 778.291 0 810.67 0C843.049 0 869.297 26.1786 869.297 58.4715Z" />
                          <path d="M994.638 58.4715C994.638 90.7645 968.39 116.943 936.011 116.943C903.632 116.943 877.384 90.7645 877.384 58.4715C877.384 26.1786 903.632 0 936.011 0C968.39 0 994.638 26.1786 994.638 58.4715Z" />
                          <path d="M1119.98 58.4715C1119.98 90.7645 1093.73 116.943 1061.35 116.943C1028.97 116.943 1002.72 90.7645 1002.72 58.4715C1002.72 26.1786 1028.97 0 1061.35 0C1093.73 0 1119.98 26.1786 1119.98 58.4715Z" />
                          <path d="M1245.32 58.4715C1245.32 90.7645 1219.07 116.943 1186.69 116.943C1154.31 116.943 1128.06 90.7645 1128.06 58.4715C1128.06 26.1786 1154.31 0 1186.69 0C1219.07 0 1245.32 26.1786 1245.32 58.4715Z" />
                          <path d="M1370.66 58.4715C1370.66 90.7645 1344.41 116.943 1312.03 116.943C1279.65 116.943 1253.41 90.7645 1253.41 58.4715C1253.41 26.1786 1279.65 0 1312.03 0C1344.41 0 1370.66 26.1786 1370.66 58.4715Z" />
                          <path d="M1496 58.4715C1496 90.7645 1469.75 116.943 1437.37 116.943C1404.99 116.943 1378.75 90.7645 1378.75 58.4715C1378.75 26.1786 1404.99 0 1437.37 0C1469.75 0 1496 26.1786 1496 58.4715Z" />
                          <path d="M117.254 183.48C117.254 215.773 91.0058 241.951 58.627 241.951C26.2482 241.951 0 215.773 0 183.48C0 151.187 26.2482 125.008 58.627 125.008C91.0058 125.008 117.254 151.187 117.254 183.48Z" />
                          <path d="M242.595 183.48C242.595 215.773 216.346 241.951 183.968 241.951C151.589 241.951 125.341 215.773 125.341 183.48C125.341 151.187 151.589 125.008 183.968 125.008C216.346 125.008 242.595 151.187 242.595 183.48Z" />
                          <path d="M367.935 183.48C367.935 215.773 341.687 241.951 309.308 241.951C276.929 241.951 250.681 215.773 250.681 183.48C250.681 151.187 276.929 125.008 309.308 125.008C341.687 125.008 367.935 151.187 367.935 183.48Z" />
                          <path d="M493.276 183.48C493.276 215.773 467.027 241.951 434.649 241.951C402.27 241.951 376.022 215.773 376.022 183.48C376.022 151.187 402.27 125.008 434.649 125.008C467.027 125.008 493.276 151.187 493.276 183.48Z" />
                          <path d="M618.616 183.48C618.616 215.773 592.368 241.951 559.989 241.951C527.61 241.951 501.362 215.773 501.362 183.48C501.362 151.187 527.61 125.008 559.989 125.008C592.368 125.008 618.616 151.187 618.616 183.48Z" />
                          <path d="M743.957 183.48C743.957 215.773 717.709 241.951 685.33 241.951C652.951 241.951 626.703 215.773 626.703 183.48C626.703 151.187 652.951 125.008 685.33 125.008C717.709 125.008 743.957 151.187 743.957 183.48Z" />
                          <path d="M869.297 183.48C869.297 215.773 843.049 241.951 810.67 241.951C778.291 241.951 752.043 215.773 752.043 183.48C752.043 151.187 778.291 125.008 810.67 125.008C843.049 125.008 869.297 151.187 869.297 183.48Z" />
                          <path d="M994.638 183.48C994.638 215.773 968.39 241.951 936.011 241.951C903.632 241.951 877.384 215.773 877.384 183.48C877.384 151.187 903.632 125.008 936.011 125.008C968.39 125.008 994.638 151.187 994.638 183.48Z" />
                          <path d="M1119.98 183.48C1119.98 215.773 1093.73 241.951 1061.35 241.951C1028.97 241.951 1002.72 215.773 1002.72 183.48C1002.72 151.187 1028.97 125.008 1061.35 125.008C1093.73 125.008 1119.98 151.187 1119.98 183.48Z" />
                          <path d="M1245.32 183.48C1245.32 215.773 1219.07 241.951 1186.69 241.951C1154.31 241.951 1128.06 215.773 1128.06 183.48C1128.06 151.187 1154.31 125.008 1186.69 125.008C1219.07 125.008 1245.32 151.187 1245.32 183.48Z" />
                          <path d="M1370.66 183.48C1370.66 215.773 1344.41 241.951 1312.03 241.951C1279.65 241.951 1253.41 215.773 1253.41 183.48C1253.41 151.187 1279.65 125.008 1312.03 125.008C1344.41 125.008 1370.66 151.187 1370.66 183.48Z" />
                          <path d="M1496 183.48C1496 215.773 1469.75 241.951 1437.37 241.951C1404.99 241.951 1378.75 215.773 1378.75 183.48C1378.75 151.187 1404.99 125.008 1437.37 125.008C1469.75 125.008 1496 151.187 1496 183.48Z" />
                          <path d="M117.254 308.488C117.254 340.781 91.0058 366.959 58.627 366.959C26.2482 366.959 0 340.781 0 308.488C0 276.195 26.2482 250.016 58.627 250.016C91.0058 250.016 117.254 276.195 117.254 308.488Z" />
                          <path d="M242.595 308.488C242.595 340.781 216.346 366.959 183.968 366.959C151.589 366.959 125.341 340.781 125.341 308.488C125.341 276.195 151.589 250.016 183.968 250.016C216.346 250.016 242.595 276.195 242.595 308.488Z" />
                          <path d="M367.935 308.488C367.935 340.781 341.687 366.959 309.308 366.959C276.929 366.959 250.681 340.781 250.681 308.488C250.681 276.195 276.929 250.016 309.308 250.016C341.687 250.016 367.935 276.195 367.935 308.488Z" />
                          <path d="M493.276 308.488C493.276 340.781 467.027 366.959 434.649 366.959C402.27 366.959 376.022 340.781 376.022 308.488C376.022 276.195 402.27 250.016 434.649 250.016C467.027 250.016 493.276 276.195 493.276 308.488Z" />
                          <path d="M618.616 308.488C618.616 340.781 592.368 366.959 559.989 366.959C527.61 366.959 501.362 340.781 501.362 308.488C501.362 276.195 527.61 250.016 559.989 250.016C592.368 250.016 618.616 276.195 618.616 308.488Z" />
                          <path d="M743.957 308.488C743.957 340.781 717.709 366.959 685.33 366.959C652.951 366.959 626.703 340.781 626.703 308.488C626.703 276.195 652.951 250.016 685.33 250.016C717.709 250.016 743.957 276.195 743.957 308.488Z" />
                          <path d="M869.297 308.488C869.297 340.781 843.049 366.959 810.67 366.959C778.291 366.959 752.043 340.781 752.043 308.488C752.043 276.195 778.291 250.016 810.67 250.016C843.049 250.016 869.297 276.195 869.297 308.488Z" />
                          <path d="M994.638 308.488C994.638 340.781 968.39 366.959 936.011 366.959C903.632 366.959 877.384 340.781 877.384 308.488C877.384 276.195 903.632 250.016 936.011 250.016C968.39 250.016 994.638 276.195 994.638 308.488Z" />
                          <path d="M1119.98 308.488C1119.98 340.781 1093.73 366.959 1061.35 366.959C1028.97 366.959 1002.72 340.781 1002.72 308.488C1002.72 276.195 1028.97 250.016 1061.35 250.016C1093.73 250.016 1119.98 276.195 1119.98 308.488Z" />
                          <path d="M1245.32 308.488C1245.32 340.781 1219.07 366.959 1186.69 366.959C1154.31 366.959 1128.06 340.781 1128.06 308.488C1128.06 276.195 1154.31 250.016 1186.69 250.016C1219.07 250.016 1245.32 276.195 1245.32 308.488Z" />
                          <path d="M1370.66 308.488C1370.66 340.781 1344.41 366.959 1312.03 366.959C1279.65 366.959 1253.41 340.781 1253.41 308.488C1253.41 276.195 1279.65 250.016 1312.03 250.016C1344.41 250.016 1370.66 276.195 1370.66 308.488Z" />
                          <path d="M1496 308.488C1496 340.781 1469.75 366.959 1437.37 366.959C1404.99 366.959 1378.75 340.781 1378.75 308.488C1378.75 276.195 1404.99 250.016 1437.37 250.016C1469.75 250.016 1496 276.195 1496 308.488Z" />
                          <path d="M117.254 433.496C117.254 465.789 91.0058 491.967 58.627 491.967C26.2482 491.967 0 465.789 0 433.496C0 401.203 26.2482 375.024 58.627 375.024C91.0058 375.024 117.254 401.203 117.254 433.496Z" />
                          <path d="M242.595 433.496C242.595 465.789 216.346 491.967 183.968 491.967C151.589 491.967 125.341 465.789 125.341 433.496C125.341 401.203 151.589 375.024 183.968 375.024C216.346 375.024 242.595 401.203 242.595 433.496Z" />
                          <path d="M367.935 433.496C367.935 465.789 341.687 491.967 309.308 491.967C276.929 491.967 250.681 465.789 250.681 433.496C250.681 401.203 276.929 375.024 309.308 375.024C341.687 375.024 367.935 401.203 367.935 433.496Z" />
                          <path d="M493.276 433.496C493.276 465.789 467.027 491.967 434.649 491.967C402.27 491.967 376.022 465.789 376.022 433.496C376.022 401.203 402.27 375.024 434.649 375.024C467.027 375.024 493.276 401.203 493.276 433.496Z" />
                          <path d="M618.616 433.496C618.616 465.789 592.368 491.967 559.989 491.967C527.61 491.967 501.362 465.789 501.362 433.496C501.362 401.203 527.61 375.024 559.989 375.024C592.368 375.024 618.616 401.203 618.616 433.496Z" />
                          <path d="M743.957 433.496C743.957 465.789 717.709 491.967 685.33 491.967C652.951 491.967 626.703 465.789 626.703 433.496C626.703 401.203 652.951 375.024 685.33 375.024C717.709 375.024 743.957 401.203 743.957 433.496Z" />
                          <path d="M869.297 433.496C869.297 465.789 843.049 491.967 810.67 491.967C778.291 491.967 752.043 465.789 752.043 433.496C752.043 401.203 778.291 375.024 810.67 375.024C843.049 375.024 869.297 401.203 869.297 433.496Z" />
                          <path d="M994.638 433.496C994.638 465.789 968.39 491.967 936.011 491.967C903.632 491.967 877.384 465.789 877.384 433.496C877.384 401.203 903.632 375.024 936.011 375.024C968.39 375.024 994.638 401.203 994.638 433.496Z" />
                          <path d="M1119.98 433.496C1119.98 465.789 1093.73 491.967 1061.35 491.967C1028.97 491.967 1002.72 465.789 1002.72 433.496C1002.72 401.203 1028.97 375.024 1061.35 375.024C1093.73 375.024 1119.98 401.203 1119.98 433.496Z" />
                          <path d="M1245.32 433.496C1245.32 465.789 1219.07 491.967 1186.69 491.967C1154.31 491.967 1128.06 465.789 1128.06 433.496C1128.06 401.203 1154.31 375.024 1186.69 375.024C1219.07 375.024 1245.32 401.203 1245.32 433.496Z" />
                          <path d="M1370.66 433.496C1370.66 465.789 1344.41 491.967 1312.03 491.967C1279.65 491.967 1253.41 465.789 1253.41 433.496C1253.41 401.203 1279.65 375.024 1312.03 375.024C1344.41 375.024 1370.66 401.203 1370.66 433.496Z" />
                          <path d="M1496 433.496C1496 465.789 1469.75 491.967 1437.37 491.967C1404.99 491.967 1378.75 465.789 1378.75 433.496C1378.75 401.203 1404.99 375.024 1437.37 375.024C1469.75 375.024 1496 401.203 1496 433.496Z" />
                          <path d="M117.254 558.504C117.254 590.797 91.0058 616.976 58.627 616.976C26.2482 616.976 0 590.797 0 558.504C0 526.211 26.2482 500.033 58.627 500.033C91.0058 500.033 117.254 526.211 117.254 558.504Z" />
                          <path d="M242.595 558.504C242.595 590.797 216.346 616.976 183.968 616.976C151.589 616.976 125.341 590.797 125.341 558.504C125.341 526.211 151.589 500.033 183.968 500.033C216.346 500.033 242.595 526.211 242.595 558.504Z" />
                          <path d="M367.935 558.504C367.935 590.797 341.687 616.976 309.308 616.976C276.929 616.976 250.681 590.797 250.681 558.504C250.681 526.211 276.929 500.033 309.308 500.033C341.687 500.033 367.935 526.211 367.935 558.504Z" />
                          <path d="M493.276 558.504C493.276 590.797 467.027 616.976 434.649 616.976C402.27 616.976 376.022 590.797 376.022 558.504C376.022 526.211 402.27 500.033 434.649 500.033C467.027 500.033 493.276 526.211 493.276 558.504Z" />
                          <path d="M618.616 558.504C618.616 590.797 592.368 616.976 559.989 616.976C527.61 616.976 501.362 590.797 501.362 558.504C501.362 526.211 527.61 500.033 559.989 500.033C592.368 500.033 618.616 526.211 618.616 558.504Z" />
                          <path d="M743.957 558.504C743.957 590.797 717.709 616.976 685.33 616.976C652.951 616.976 626.703 590.797 626.703 558.504C626.703 526.211 652.951 500.033 685.33 500.033C717.709 500.033 743.957 526.211 743.957 558.504Z" />
                          <path d="M869.297 558.504C869.297 590.797 843.049 616.976 810.67 616.976C778.291 616.976 752.043 590.797 752.043 558.504C752.043 526.211 778.291 500.033 810.67 500.033C843.049 500.033 869.297 526.211 869.297 558.504Z" />
                          <path d="M994.638 558.504C994.638 590.797 968.39 616.976 936.011 616.976C903.632 616.976 877.384 590.797 877.384 558.504C877.384 526.211 903.632 500.033 936.011 500.033C968.39 500.033 994.638 526.211 994.638 558.504Z" />
                          <path d="M1119.98 558.504C1119.98 590.797 1093.73 616.976 1061.35 616.976C1028.97 616.976 1002.72 590.797 1002.72 558.504C1002.72 526.211 1028.97 500.033 1061.35 500.033C1093.73 500.033 1119.98 526.211 1119.98 558.504Z" />
                          <path d="M1245.32 558.504C1245.32 590.797 1219.07 616.976 1186.69 616.976C1154.31 616.976 1128.06 590.797 1128.06 558.504C1128.06 526.211 1154.31 500.033 1186.69 500.033C1219.07 500.033 1245.32 526.211 1245.32 558.504Z" />
                          <path d="M1370.66 558.504C1370.66 590.797 1344.41 616.976 1312.03 616.976C1279.65 616.976 1253.41 590.797 1253.41 558.504C1253.41 526.211 1279.65 500.033 1312.03 500.033C1344.41 500.033 1370.66 526.211 1370.66 558.504Z" />
                          <path d="M1496 558.504C1496 590.797 1469.75 616.976 1437.37 616.976C1404.99 616.976 1378.75 590.797 1378.75 558.504C1378.75 526.211 1404.99 500.033 1437.37 500.033C1469.75 500.033 1496 526.211 1496 558.504Z" />
                          <path d="M117.254 683.512C117.254 715.805 91.0058 741.984 58.627 741.984C26.2482 741.984 0 715.805 0 683.512C0 651.219 26.2482 625.041 58.627 625.041C91.0058 625.041 117.254 651.219 117.254 683.512Z" />
                          <path d="M242.595 683.512C242.595 715.805 216.346 741.984 183.968 741.984C151.589 741.984 125.341 715.805 125.341 683.512C125.341 651.219 151.589 625.041 183.968 625.041C216.346 625.041 242.595 651.219 242.595 683.512Z" />
                          <path d="M367.935 683.512C367.935 715.805 341.687 741.984 309.308 741.984C276.929 741.984 250.681 715.805 250.681 683.512C250.681 651.219 276.929 625.041 309.308 625.041C341.687 625.041 367.935 651.219 367.935 683.512Z" />
                          <path d="M493.276 683.512C493.276 715.805 467.027 741.984 434.649 741.984C402.27 741.984 376.022 715.805 376.022 683.512C376.022 651.219 402.27 625.041 434.649 625.041C467.027 625.041 493.276 651.219 493.276 683.512Z" />
                          <path d="M618.616 683.512C618.616 715.805 592.368 741.984 559.989 741.984C527.61 741.984 501.362 715.805 501.362 683.512C501.362 651.219 527.61 625.041 559.989 625.041C592.368 625.041 618.616 651.219 618.616 683.512Z" />
                          <path d="M743.957 683.512C743.957 715.805 717.709 741.984 685.33 741.984C652.951 741.984 626.703 715.805 626.703 683.512C626.703 651.219 652.951 625.041 685.33 625.041C717.709 625.041 743.957 651.219 743.957 683.512Z" />
                          <path d="M869.297 683.512C869.297 715.805 843.049 741.984 810.67 741.984C778.291 741.984 752.043 715.805 752.043 683.512C752.043 651.219 778.291 625.041 810.67 625.041C843.049 625.041 869.297 651.219 869.297 683.512Z" />
                          <path d="M994.638 683.512C994.638 715.805 968.39 741.984 936.011 741.984C903.632 741.984 877.384 715.805 877.384 683.512C877.384 651.219 903.632 625.041 936.011 625.041C968.39 625.041 994.638 651.219 994.638 683.512Z" />
                          <path d="M1119.98 683.512C1119.98 715.805 1093.73 741.984 1061.35 741.984C1028.97 741.984 1002.72 715.805 1002.72 683.512C1002.72 651.219 1028.97 625.041 1061.35 625.041C1093.73 625.041 1119.98 651.219 1119.98 683.512Z" />
                          <path d="M1245.32 683.512C1245.32 715.805 1219.07 741.984 1186.69 741.984C1154.31 741.984 1128.06 715.805 1128.06 683.512C1128.06 651.219 1154.31 625.041 1186.69 625.041C1219.07 625.041 1245.32 651.219 1245.32 683.512Z" />
                          <path d="M1370.66 683.512C1370.66 715.805 1344.41 741.984 1312.03 741.984C1279.65 741.984 1253.41 715.805 1253.41 683.512C1253.41 651.219 1279.65 625.041 1312.03 625.041C1344.41 625.041 1370.66 651.219 1370.66 683.512Z" />
                          <path d="M1496 683.512C1496 715.805 1469.75 741.984 1437.37 741.984C1404.99 741.984 1378.75 715.805 1378.75 683.512C1378.75 651.219 1404.99 625.041 1437.37 625.041C1469.75 625.041 1496 651.219 1496 683.512Z" />
                          <path d="M117.254 808.52C117.254 840.813 91.0058 866.992 58.627 866.992C26.2482 866.992 0 840.813 0 808.52C0 776.227 26.2482 750.049 58.627 750.049C91.0058 750.049 117.254 776.227 117.254 808.52Z" />
                          <path d="M242.595 808.52C242.595 840.813 216.346 866.992 183.968 866.992C151.589 866.992 125.341 840.813 125.341 808.52C125.341 776.227 151.589 750.049 183.968 750.049C216.346 750.049 242.595 776.227 242.595 808.52Z" />
                          <path d="M367.935 808.52C367.935 840.813 341.687 866.992 309.308 866.992C276.929 866.992 250.681 840.813 250.681 808.52C250.681 776.227 276.929 750.049 309.308 750.049C341.687 750.049 367.935 776.227 367.935 808.52Z" />
                          <path d="M493.276 808.52C493.276 840.813 467.027 866.992 434.649 866.992C402.27 866.992 376.022 840.813 376.022 808.52C376.022 776.227 402.27 750.049 434.649 750.049C467.027 750.049 493.276 776.227 493.276 808.52Z" />
                          <path d="M618.616 808.52C618.616 840.813 592.368 866.992 559.989 866.992C527.61 866.992 501.362 840.813 501.362 808.52C501.362 776.227 527.61 750.049 559.989 750.049C592.368 750.049 618.616 776.227 618.616 808.52Z" />
                          <path d="M743.957 808.52C743.957 840.813 717.709 866.992 685.33 866.992C652.951 866.992 626.703 840.813 626.703 808.52C626.703 776.227 652.951 750.049 685.33 750.049C717.709 750.049 743.957 776.227 743.957 808.52Z" />
                          <path d="M869.297 808.52C869.297 840.813 843.049 866.992 810.67 866.992C778.291 866.992 752.043 840.813 752.043 808.52C752.043 776.227 778.291 750.049 810.67 750.049C843.049 750.049 869.297 776.227 869.297 808.52Z" />
                          <path d="M994.638 808.52C994.638 840.813 968.39 866.992 936.011 866.992C903.632 866.992 877.384 840.813 877.384 808.52C877.384 776.227 903.632 750.049 936.011 750.049C968.39 750.049 994.638 776.227 994.638 808.52Z" />
                          <path d="M1119.98 808.52C1119.98 840.813 1093.73 866.992 1061.35 866.992C1028.97 866.992 1002.72 840.813 1002.72 808.52C1002.72 776.227 1028.97 750.049 1061.35 750.049C1093.73 750.049 1119.98 776.227 1119.98 808.52Z" />
                          <path d="M1245.32 808.52C1245.32 840.813 1219.07 866.992 1186.69 866.992C1154.31 866.992 1128.06 840.813 1128.06 808.52C1128.06 776.227 1154.31 750.049 1186.69 750.049C1219.07 750.049 1245.32 776.227 1245.32 808.52Z" />
                          <path d="M1370.66 808.52C1370.66 840.813 1344.41 866.992 1312.03 866.992C1279.65 866.992 1253.41 840.813 1253.41 808.52C1253.41 776.227 1279.65 750.049 1312.03 750.049C1344.41 750.049 1370.66 776.227 1370.66 808.52Z" />
                          <path d="M1496 808.52C1496 840.813 1469.75 866.992 1437.37 866.992C1404.99 866.992 1378.75 840.813 1378.75 808.52C1378.75 776.227 1404.99 750.049 1437.37 750.049C1469.75 750.049 1496 776.227 1496 808.52Z" />
                          <path d="M117.254 933.528C117.254 965.821 91.0058 992 58.627 992C26.2482 992 0 965.821 0 933.528C0 901.236 26.2482 875.057 58.627 875.057C91.0058 875.057 117.254 901.236 117.254 933.528Z" />
                          <path d="M242.595 933.528C242.595 965.821 216.346 992 183.968 992C151.589 992 125.341 965.821 125.341 933.528C125.341 901.236 151.589 875.057 183.968 875.057C216.346 875.057 242.595 901.236 242.595 933.528Z" />
                          <path d="M367.935 933.528C367.935 965.821 341.687 992 309.308 992C276.929 992 250.681 965.821 250.681 933.528C250.681 901.236 276.929 875.057 309.308 875.057C341.687 875.057 367.935 901.236 367.935 933.528Z" />
                          <path d="M493.276 933.528C493.276 965.821 467.027 992 434.649 992C402.27 992 376.022 965.821 376.022 933.528C376.022 901.236 402.27 875.057 434.649 875.057C467.027 875.057 493.276 901.236 493.276 933.528Z" />
                          <path d="M618.616 933.528C618.616 965.821 592.368 992 559.989 992C527.61 992 501.362 965.821 501.362 933.528C501.362 901.236 527.61 875.057 559.989 875.057C592.368 875.057 618.616 901.236 618.616 933.528Z" />
                          <path d="M743.957 933.528C743.957 965.821 717.709 992 685.33 992C652.951 992 626.703 965.821 626.703 933.528C626.703 901.236 652.951 875.057 685.33 875.057C717.709 875.057 743.957 901.236 743.957 933.528Z" />
                          <path d="M869.297 933.528C869.297 965.821 843.049 992 810.67 992C778.291 992 752.043 965.821 752.043 933.528C752.043 901.236 778.291 875.057 810.67 875.057C843.049 875.057 869.297 901.236 869.297 933.528Z" />
                          <path d="M994.638 933.528C994.638 965.821 968.39 992 936.011 992C903.632 992 877.384 965.821 877.384 933.528C877.384 901.236 903.632 875.057 936.011 875.057C968.39 875.057 994.638 901.236 994.638 933.528Z" />
                          <path d="M1119.98 933.528C1119.98 965.821 1093.73 992 1061.35 992C1028.97 992 1002.72 965.821 1002.72 933.528C1002.72 901.236 1028.97 875.057 1061.35 875.057C1093.73 875.057 1119.98 901.236 1119.98 933.528Z" />
                          <path d="M1245.32 933.528C1245.32 965.821 1219.07 992 1186.69 992C1154.31 992 1128.06 965.821 1128.06 933.528C1128.06 901.236 1154.31 875.057 1186.69 875.057C1219.07 875.057 1245.32 901.236 1245.32 933.528Z" />
                          <path d="M1370.66 933.528C1370.66 965.821 1344.41 992 1312.03 992C1279.65 992 1253.41 965.821 1253.41 933.528C1253.41 901.236 1279.65 875.057 1312.03 875.057C1344.41 875.057 1370.66 901.236 1370.66 933.528Z" />
                          <path d="M1496 933.528C1496 965.821 1469.75 992 1437.37 992C1404.99 992 1378.75 965.821 1378.75 933.528C1378.75 901.236 1404.99 875.057 1437.37 875.057C1469.75 875.057 1496 901.236 1496 933.528Z" />
                        </mask>
                        <path
                          d="M117.254 58.4715C117.254 90.7645 91.0058 116.943 58.627 116.943C26.2482 116.943 0 90.7645 0 58.4715C0 26.1786 26.2482 0 58.627 0C91.0058 0 117.254 26.1786 117.254 58.4715Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M242.595 58.4715C242.595 90.7645 216.346 116.943 183.968 116.943C151.589 116.943 125.341 90.7645 125.341 58.4715C125.341 26.1786 151.589 0 183.968 0C216.346 0 242.595 26.1786 242.595 58.4715Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M367.935 58.4715C367.935 90.7645 341.687 116.943 309.308 116.943C276.929 116.943 250.681 90.7645 250.681 58.4715C250.681 26.1786 276.929 0 309.308 0C341.687 0 367.935 26.1786 367.935 58.4715Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M493.276 58.4715C493.276 90.7645 467.027 116.943 434.649 116.943C402.27 116.943 376.022 90.7645 376.022 58.4715C376.022 26.1786 402.27 0 434.649 0C467.027 0 493.276 26.1786 493.276 58.4715Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M618.616 58.4715C618.616 90.7645 592.368 116.943 559.989 116.943C527.61 116.943 501.362 90.7645 501.362 58.4715C501.362 26.1786 527.61 0 559.989 0C592.368 0 618.616 26.1786 618.616 58.4715Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M743.957 58.4715C743.957 90.7645 717.709 116.943 685.33 116.943C652.951 116.943 626.703 90.7645 626.703 58.4715C626.703 26.1786 652.951 0 685.33 0C717.709 0 743.957 26.1786 743.957 58.4715Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M869.297 58.4715C869.297 90.7645 843.049 116.943 810.67 116.943C778.291 116.943 752.043 90.7645 752.043 58.4715C752.043 26.1786 778.291 0 810.67 0C843.049 0 869.297 26.1786 869.297 58.4715Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M994.638 58.4715C994.638 90.7645 968.39 116.943 936.011 116.943C903.632 116.943 877.384 90.7645 877.384 58.4715C877.384 26.1786 903.632 0 936.011 0C968.39 0 994.638 26.1786 994.638 58.4715Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1119.98 58.4715C1119.98 90.7645 1093.73 116.943 1061.35 116.943C1028.97 116.943 1002.72 90.7645 1002.72 58.4715C1002.72 26.1786 1028.97 0 1061.35 0C1093.73 0 1119.98 26.1786 1119.98 58.4715Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1245.32 58.4715C1245.32 90.7645 1219.07 116.943 1186.69 116.943C1154.31 116.943 1128.06 90.7645 1128.06 58.4715C1128.06 26.1786 1154.31 0 1186.69 0C1219.07 0 1245.32 26.1786 1245.32 58.4715Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1370.66 58.4715C1370.66 90.7645 1344.41 116.943 1312.03 116.943C1279.65 116.943 1253.41 90.7645 1253.41 58.4715C1253.41 26.1786 1279.65 0 1312.03 0C1344.41 0 1370.66 26.1786 1370.66 58.4715Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1496 58.4715C1496 90.7645 1469.75 116.943 1437.37 116.943C1404.99 116.943 1378.75 90.7645 1378.75 58.4715C1378.75 26.1786 1404.99 0 1437.37 0C1469.75 0 1496 26.1786 1496 58.4715Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M117.254 183.48C117.254 215.773 91.0058 241.951 58.627 241.951C26.2482 241.951 0 215.773 0 183.48C0 151.187 26.2482 125.008 58.627 125.008C91.0058 125.008 117.254 151.187 117.254 183.48Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M242.595 183.48C242.595 215.773 216.346 241.951 183.968 241.951C151.589 241.951 125.341 215.773 125.341 183.48C125.341 151.187 151.589 125.008 183.968 125.008C216.346 125.008 242.595 151.187 242.595 183.48Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M367.935 183.48C367.935 215.773 341.687 241.951 309.308 241.951C276.929 241.951 250.681 215.773 250.681 183.48C250.681 151.187 276.929 125.008 309.308 125.008C341.687 125.008 367.935 151.187 367.935 183.48Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M493.276 183.48C493.276 215.773 467.027 241.951 434.649 241.951C402.27 241.951 376.022 215.773 376.022 183.48C376.022 151.187 402.27 125.008 434.649 125.008C467.027 125.008 493.276 151.187 493.276 183.48Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M618.616 183.48C618.616 215.773 592.368 241.951 559.989 241.951C527.61 241.951 501.362 215.773 501.362 183.48C501.362 151.187 527.61 125.008 559.989 125.008C592.368 125.008 618.616 151.187 618.616 183.48Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M743.957 183.48C743.957 215.773 717.709 241.951 685.33 241.951C652.951 241.951 626.703 215.773 626.703 183.48C626.703 151.187 652.951 125.008 685.33 125.008C717.709 125.008 743.957 151.187 743.957 183.48Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M869.297 183.48C869.297 215.773 843.049 241.951 810.67 241.951C778.291 241.951 752.043 215.773 752.043 183.48C752.043 151.187 778.291 125.008 810.67 125.008C843.049 125.008 869.297 151.187 869.297 183.48Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M994.638 183.48C994.638 215.773 968.39 241.951 936.011 241.951C903.632 241.951 877.384 215.773 877.384 183.48C877.384 151.187 903.632 125.008 936.011 125.008C968.39 125.008 994.638 151.187 994.638 183.48Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1119.98 183.48C1119.98 215.773 1093.73 241.951 1061.35 241.951C1028.97 241.951 1002.72 215.773 1002.72 183.48C1002.72 151.187 1028.97 125.008 1061.35 125.008C1093.73 125.008 1119.98 151.187 1119.98 183.48Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1245.32 183.48C1245.32 215.773 1219.07 241.951 1186.69 241.951C1154.31 241.951 1128.06 215.773 1128.06 183.48C1128.06 151.187 1154.31 125.008 1186.69 125.008C1219.07 125.008 1245.32 151.187 1245.32 183.48Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1370.66 183.48C1370.66 215.773 1344.41 241.951 1312.03 241.951C1279.65 241.951 1253.41 215.773 1253.41 183.48C1253.41 151.187 1279.65 125.008 1312.03 125.008C1344.41 125.008 1370.66 151.187 1370.66 183.48Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1496 183.48C1496 215.773 1469.75 241.951 1437.37 241.951C1404.99 241.951 1378.75 215.773 1378.75 183.48C1378.75 151.187 1404.99 125.008 1437.37 125.008C1469.75 125.008 1496 151.187 1496 183.48Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M117.254 308.488C117.254 340.781 91.0058 366.959 58.627 366.959C26.2482 366.959 0 340.781 0 308.488C0 276.195 26.2482 250.016 58.627 250.016C91.0058 250.016 117.254 276.195 117.254 308.488Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M242.595 308.488C242.595 340.781 216.346 366.959 183.968 366.959C151.589 366.959 125.341 340.781 125.341 308.488C125.341 276.195 151.589 250.016 183.968 250.016C216.346 250.016 242.595 276.195 242.595 308.488Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M367.935 308.488C367.935 340.781 341.687 366.959 309.308 366.959C276.929 366.959 250.681 340.781 250.681 308.488C250.681 276.195 276.929 250.016 309.308 250.016C341.687 250.016 367.935 276.195 367.935 308.488Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M493.276 308.488C493.276 340.781 467.027 366.959 434.649 366.959C402.27 366.959 376.022 340.781 376.022 308.488C376.022 276.195 402.27 250.016 434.649 250.016C467.027 250.016 493.276 276.195 493.276 308.488Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M618.616 308.488C618.616 340.781 592.368 366.959 559.989 366.959C527.61 366.959 501.362 340.781 501.362 308.488C501.362 276.195 527.61 250.016 559.989 250.016C592.368 250.016 618.616 276.195 618.616 308.488Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M743.957 308.488C743.957 340.781 717.709 366.959 685.33 366.959C652.951 366.959 626.703 340.781 626.703 308.488C626.703 276.195 652.951 250.016 685.33 250.016C717.709 250.016 743.957 276.195 743.957 308.488Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M869.297 308.488C869.297 340.781 843.049 366.959 810.67 366.959C778.291 366.959 752.043 340.781 752.043 308.488C752.043 276.195 778.291 250.016 810.67 250.016C843.049 250.016 869.297 276.195 869.297 308.488Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M994.638 308.488C994.638 340.781 968.39 366.959 936.011 366.959C903.632 366.959 877.384 340.781 877.384 308.488C877.384 276.195 903.632 250.016 936.011 250.016C968.39 250.016 994.638 276.195 994.638 308.488Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1119.98 308.488C1119.98 340.781 1093.73 366.959 1061.35 366.959C1028.97 366.959 1002.72 340.781 1002.72 308.488C1002.72 276.195 1028.97 250.016 1061.35 250.016C1093.73 250.016 1119.98 276.195 1119.98 308.488Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1245.32 308.488C1245.32 340.781 1219.07 366.959 1186.69 366.959C1154.31 366.959 1128.06 340.781 1128.06 308.488C1128.06 276.195 1154.31 250.016 1186.69 250.016C1219.07 250.016 1245.32 276.195 1245.32 308.488Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1370.66 308.488C1370.66 340.781 1344.41 366.959 1312.03 366.959C1279.65 366.959 1253.41 340.781 1253.41 308.488C1253.41 276.195 1279.65 250.016 1312.03 250.016C1344.41 250.016 1370.66 276.195 1370.66 308.488Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1496 308.488C1496 340.781 1469.75 366.959 1437.37 366.959C1404.99 366.959 1378.75 340.781 1378.75 308.488C1378.75 276.195 1404.99 250.016 1437.37 250.016C1469.75 250.016 1496 276.195 1496 308.488Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M117.254 433.496C117.254 465.789 91.0058 491.967 58.627 491.967C26.2482 491.967 0 465.789 0 433.496C0 401.203 26.2482 375.024 58.627 375.024C91.0058 375.024 117.254 401.203 117.254 433.496Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M242.595 433.496C242.595 465.789 216.346 491.967 183.968 491.967C151.589 491.967 125.341 465.789 125.341 433.496C125.341 401.203 151.589 375.024 183.968 375.024C216.346 375.024 242.595 401.203 242.595 433.496Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M367.935 433.496C367.935 465.789 341.687 491.967 309.308 491.967C276.929 491.967 250.681 465.789 250.681 433.496C250.681 401.203 276.929 375.024 309.308 375.024C341.687 375.024 367.935 401.203 367.935 433.496Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M493.276 433.496C493.276 465.789 467.027 491.967 434.649 491.967C402.27 491.967 376.022 465.789 376.022 433.496C376.022 401.203 402.27 375.024 434.649 375.024C467.027 375.024 493.276 401.203 493.276 433.496Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M618.616 433.496C618.616 465.789 592.368 491.967 559.989 491.967C527.61 491.967 501.362 465.789 501.362 433.496C501.362 401.203 527.61 375.024 559.989 375.024C592.368 375.024 618.616 401.203 618.616 433.496Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M743.957 433.496C743.957 465.789 717.709 491.967 685.33 491.967C652.951 491.967 626.703 465.789 626.703 433.496C626.703 401.203 652.951 375.024 685.33 375.024C717.709 375.024 743.957 401.203 743.957 433.496Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M869.297 433.496C869.297 465.789 843.049 491.967 810.67 491.967C778.291 491.967 752.043 465.789 752.043 433.496C752.043 401.203 778.291 375.024 810.67 375.024C843.049 375.024 869.297 401.203 869.297 433.496Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M994.638 433.496C994.638 465.789 968.39 491.967 936.011 491.967C903.632 491.967 877.384 465.789 877.384 433.496C877.384 401.203 903.632 375.024 936.011 375.024C968.39 375.024 994.638 401.203 994.638 433.496Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1119.98 433.496C1119.98 465.789 1093.73 491.967 1061.35 491.967C1028.97 491.967 1002.72 465.789 1002.72 433.496C1002.72 401.203 1028.97 375.024 1061.35 375.024C1093.73 375.024 1119.98 401.203 1119.98 433.496Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1245.32 433.496C1245.32 465.789 1219.07 491.967 1186.69 491.967C1154.31 491.967 1128.06 465.789 1128.06 433.496C1128.06 401.203 1154.31 375.024 1186.69 375.024C1219.07 375.024 1245.32 401.203 1245.32 433.496Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1370.66 433.496C1370.66 465.789 1344.41 491.967 1312.03 491.967C1279.65 491.967 1253.41 465.789 1253.41 433.496C1253.41 401.203 1279.65 375.024 1312.03 375.024C1344.41 375.024 1370.66 401.203 1370.66 433.496Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1496 433.496C1496 465.789 1469.75 491.967 1437.37 491.967C1404.99 491.967 1378.75 465.789 1378.75 433.496C1378.75 401.203 1404.99 375.024 1437.37 375.024C1469.75 375.024 1496 401.203 1496 433.496Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M117.254 558.504C117.254 590.797 91.0058 616.976 58.627 616.976C26.2482 616.976 0 590.797 0 558.504C0 526.211 26.2482 500.033 58.627 500.033C91.0058 500.033 117.254 526.211 117.254 558.504Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M242.595 558.504C242.595 590.797 216.346 616.976 183.968 616.976C151.589 616.976 125.341 590.797 125.341 558.504C125.341 526.211 151.589 500.033 183.968 500.033C216.346 500.033 242.595 526.211 242.595 558.504Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M367.935 558.504C367.935 590.797 341.687 616.976 309.308 616.976C276.929 616.976 250.681 590.797 250.681 558.504C250.681 526.211 276.929 500.033 309.308 500.033C341.687 500.033 367.935 526.211 367.935 558.504Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M493.276 558.504C493.276 590.797 467.027 616.976 434.649 616.976C402.27 616.976 376.022 590.797 376.022 558.504C376.022 526.211 402.27 500.033 434.649 500.033C467.027 500.033 493.276 526.211 493.276 558.504Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M618.616 558.504C618.616 590.797 592.368 616.976 559.989 616.976C527.61 616.976 501.362 590.797 501.362 558.504C501.362 526.211 527.61 500.033 559.989 500.033C592.368 500.033 618.616 526.211 618.616 558.504Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M743.957 558.504C743.957 590.797 717.709 616.976 685.33 616.976C652.951 616.976 626.703 590.797 626.703 558.504C626.703 526.211 652.951 500.033 685.33 500.033C717.709 500.033 743.957 526.211 743.957 558.504Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M869.297 558.504C869.297 590.797 843.049 616.976 810.67 616.976C778.291 616.976 752.043 590.797 752.043 558.504C752.043 526.211 778.291 500.033 810.67 500.033C843.049 500.033 869.297 526.211 869.297 558.504Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M994.638 558.504C994.638 590.797 968.39 616.976 936.011 616.976C903.632 616.976 877.384 590.797 877.384 558.504C877.384 526.211 903.632 500.033 936.011 500.033C968.39 500.033 994.638 526.211 994.638 558.504Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1119.98 558.504C1119.98 590.797 1093.73 616.976 1061.35 616.976C1028.97 616.976 1002.72 590.797 1002.72 558.504C1002.72 526.211 1028.97 500.033 1061.35 500.033C1093.73 500.033 1119.98 526.211 1119.98 558.504Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1245.32 558.504C1245.32 590.797 1219.07 616.976 1186.69 616.976C1154.31 616.976 1128.06 590.797 1128.06 558.504C1128.06 526.211 1154.31 500.033 1186.69 500.033C1219.07 500.033 1245.32 526.211 1245.32 558.504Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1370.66 558.504C1370.66 590.797 1344.41 616.976 1312.03 616.976C1279.65 616.976 1253.41 590.797 1253.41 558.504C1253.41 526.211 1279.65 500.033 1312.03 500.033C1344.41 500.033 1370.66 526.211 1370.66 558.504Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1496 558.504C1496 590.797 1469.75 616.976 1437.37 616.976C1404.99 616.976 1378.75 590.797 1378.75 558.504C1378.75 526.211 1404.99 500.033 1437.37 500.033C1469.75 500.033 1496 526.211 1496 558.504Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M117.254 683.512C117.254 715.805 91.0058 741.984 58.627 741.984C26.2482 741.984 0 715.805 0 683.512C0 651.219 26.2482 625.041 58.627 625.041C91.0058 625.041 117.254 651.219 117.254 683.512Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M242.595 683.512C242.595 715.805 216.346 741.984 183.968 741.984C151.589 741.984 125.341 715.805 125.341 683.512C125.341 651.219 151.589 625.041 183.968 625.041C216.346 625.041 242.595 651.219 242.595 683.512Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M367.935 683.512C367.935 715.805 341.687 741.984 309.308 741.984C276.929 741.984 250.681 715.805 250.681 683.512C250.681 651.219 276.929 625.041 309.308 625.041C341.687 625.041 367.935 651.219 367.935 683.512Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M493.276 683.512C493.276 715.805 467.027 741.984 434.649 741.984C402.27 741.984 376.022 715.805 376.022 683.512C376.022 651.219 402.27 625.041 434.649 625.041C467.027 625.041 493.276 651.219 493.276 683.512Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M618.616 683.512C618.616 715.805 592.368 741.984 559.989 741.984C527.61 741.984 501.362 715.805 501.362 683.512C501.362 651.219 527.61 625.041 559.989 625.041C592.368 625.041 618.616 651.219 618.616 683.512Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M743.957 683.512C743.957 715.805 717.709 741.984 685.33 741.984C652.951 741.984 626.703 715.805 626.703 683.512C626.703 651.219 652.951 625.041 685.33 625.041C717.709 625.041 743.957 651.219 743.957 683.512Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M869.297 683.512C869.297 715.805 843.049 741.984 810.67 741.984C778.291 741.984 752.043 715.805 752.043 683.512C752.043 651.219 778.291 625.041 810.67 625.041C843.049 625.041 869.297 651.219 869.297 683.512Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M994.638 683.512C994.638 715.805 968.39 741.984 936.011 741.984C903.632 741.984 877.384 715.805 877.384 683.512C877.384 651.219 903.632 625.041 936.011 625.041C968.39 625.041 994.638 651.219 994.638 683.512Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1119.98 683.512C1119.98 715.805 1093.73 741.984 1061.35 741.984C1028.97 741.984 1002.72 715.805 1002.72 683.512C1002.72 651.219 1028.97 625.041 1061.35 625.041C1093.73 625.041 1119.98 651.219 1119.98 683.512Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1245.32 683.512C1245.32 715.805 1219.07 741.984 1186.69 741.984C1154.31 741.984 1128.06 715.805 1128.06 683.512C1128.06 651.219 1154.31 625.041 1186.69 625.041C1219.07 625.041 1245.32 651.219 1245.32 683.512Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1370.66 683.512C1370.66 715.805 1344.41 741.984 1312.03 741.984C1279.65 741.984 1253.41 715.805 1253.41 683.512C1253.41 651.219 1279.65 625.041 1312.03 625.041C1344.41 625.041 1370.66 651.219 1370.66 683.512Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1496 683.512C1496 715.805 1469.75 741.984 1437.37 741.984C1404.99 741.984 1378.75 715.805 1378.75 683.512C1378.75 651.219 1404.99 625.041 1437.37 625.041C1469.75 625.041 1496 651.219 1496 683.512Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M117.254 808.52C117.254 840.813 91.0058 866.992 58.627 866.992C26.2482 866.992 0 840.813 0 808.52C0 776.227 26.2482 750.049 58.627 750.049C91.0058 750.049 117.254 776.227 117.254 808.52Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M242.595 808.52C242.595 840.813 216.346 866.992 183.968 866.992C151.589 866.992 125.341 840.813 125.341 808.52C125.341 776.227 151.589 750.049 183.968 750.049C216.346 750.049 242.595 776.227 242.595 808.52Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M367.935 808.52C367.935 840.813 341.687 866.992 309.308 866.992C276.929 866.992 250.681 840.813 250.681 808.52C250.681 776.227 276.929 750.049 309.308 750.049C341.687 750.049 367.935 776.227 367.935 808.52Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M493.276 808.52C493.276 840.813 467.027 866.992 434.649 866.992C402.27 866.992 376.022 840.813 376.022 808.52C376.022 776.227 402.27 750.049 434.649 750.049C467.027 750.049 493.276 776.227 493.276 808.52Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M618.616 808.52C618.616 840.813 592.368 866.992 559.989 866.992C527.61 866.992 501.362 840.813 501.362 808.52C501.362 776.227 527.61 750.049 559.989 750.049C592.368 750.049 618.616 776.227 618.616 808.52Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M743.957 808.52C743.957 840.813 717.709 866.992 685.33 866.992C652.951 866.992 626.703 840.813 626.703 808.52C626.703 776.227 652.951 750.049 685.33 750.049C717.709 750.049 743.957 776.227 743.957 808.52Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M869.297 808.52C869.297 840.813 843.049 866.992 810.67 866.992C778.291 866.992 752.043 840.813 752.043 808.52C752.043 776.227 778.291 750.049 810.67 750.049C843.049 750.049 869.297 776.227 869.297 808.52Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M994.638 808.52C994.638 840.813 968.39 866.992 936.011 866.992C903.632 866.992 877.384 840.813 877.384 808.52C877.384 776.227 903.632 750.049 936.011 750.049C968.39 750.049 994.638 776.227 994.638 808.52Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1119.98 808.52C1119.98 840.813 1093.73 866.992 1061.35 866.992C1028.97 866.992 1002.72 840.813 1002.72 808.52C1002.72 776.227 1028.97 750.049 1061.35 750.049C1093.73 750.049 1119.98 776.227 1119.98 808.52Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1245.32 808.52C1245.32 840.813 1219.07 866.992 1186.69 866.992C1154.31 866.992 1128.06 840.813 1128.06 808.52C1128.06 776.227 1154.31 750.049 1186.69 750.049C1219.07 750.049 1245.32 776.227 1245.32 808.52Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1370.66 808.52C1370.66 840.813 1344.41 866.992 1312.03 866.992C1279.65 866.992 1253.41 840.813 1253.41 808.52C1253.41 776.227 1279.65 750.049 1312.03 750.049C1344.41 750.049 1370.66 776.227 1370.66 808.52Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1496 808.52C1496 840.813 1469.75 866.992 1437.37 866.992C1404.99 866.992 1378.75 840.813 1378.75 808.52C1378.75 776.227 1404.99 750.049 1437.37 750.049C1469.75 750.049 1496 776.227 1496 808.52Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M117.254 933.528C117.254 965.821 91.0058 992 58.627 992C26.2482 992 0 965.821 0 933.528C0 901.236 26.2482 875.057 58.627 875.057C91.0058 875.057 117.254 901.236 117.254 933.528Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M242.595 933.528C242.595 965.821 216.346 992 183.968 992C151.589 992 125.341 965.821 125.341 933.528C125.341 901.236 151.589 875.057 183.968 875.057C216.346 875.057 242.595 901.236 242.595 933.528Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M367.935 933.528C367.935 965.821 341.687 992 309.308 992C276.929 992 250.681 965.821 250.681 933.528C250.681 901.236 276.929 875.057 309.308 875.057C341.687 875.057 367.935 901.236 367.935 933.528Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M493.276 933.528C493.276 965.821 467.027 992 434.649 992C402.27 992 376.022 965.821 376.022 933.528C376.022 901.236 402.27 875.057 434.649 875.057C467.027 875.057 493.276 901.236 493.276 933.528Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M618.616 933.528C618.616 965.821 592.368 992 559.989 992C527.61 992 501.362 965.821 501.362 933.528C501.362 901.236 527.61 875.057 559.989 875.057C592.368 875.057 618.616 901.236 618.616 933.528Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M743.957 933.528C743.957 965.821 717.709 992 685.33 992C652.951 992 626.703 965.821 626.703 933.528C626.703 901.236 652.951 875.057 685.33 875.057C717.709 875.057 743.957 901.236 743.957 933.528Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M869.297 933.528C869.297 965.821 843.049 992 810.67 992C778.291 992 752.043 965.821 752.043 933.528C752.043 901.236 778.291 875.057 810.67 875.057C843.049 875.057 869.297 901.236 869.297 933.528Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M994.638 933.528C994.638 965.821 968.39 992 936.011 992C903.632 992 877.384 965.821 877.384 933.528C877.384 901.236 903.632 875.057 936.011 875.057C968.39 875.057 994.638 901.236 994.638 933.528Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1119.98 933.528C1119.98 965.821 1093.73 992 1061.35 992C1028.97 992 1002.72 965.821 1002.72 933.528C1002.72 901.236 1028.97 875.057 1061.35 875.057C1093.73 875.057 1119.98 901.236 1119.98 933.528Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1245.32 933.528C1245.32 965.821 1219.07 992 1186.69 992C1154.31 992 1128.06 965.821 1128.06 933.528C1128.06 901.236 1154.31 875.057 1186.69 875.057C1219.07 875.057 1245.32 901.236 1245.32 933.528Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1370.66 933.528C1370.66 965.821 1344.41 992 1312.03 992C1279.65 992 1253.41 965.821 1253.41 933.528C1253.41 901.236 1279.65 875.057 1312.03 875.057C1344.41 875.057 1370.66 901.236 1370.66 933.528Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                        <path
                          d="M1496 933.528C1496 965.821 1469.75 992 1437.37 992C1404.99 992 1378.75 965.821 1378.75 933.528C1378.75 901.236 1404.99 875.057 1437.37 875.057C1469.75 875.057 1496 901.236 1496 933.528Z"
                          stroke="#C6203F"
                          strokeWidth={3}
                          mask="url(#path-1-inside-1_3768_40986)"
                        />
                      </svg>
                    </div>
                    <div className="w-embed w-script" />
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section
            data-theme="dark"
            className="the-problem-section hide-desktop"
          >
            <div className="padding-global">
              <div className="container-large">
                <div className="padding-vertical padding-80">
                  <div className="the-solution-mobile_component">
                    <div className="the-problem-heading">
                      <div className="label">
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
                          CAPABILITIES
                        </div>
                      </div>
                      <div className="max-width-768">
                        <h2 className="t-heading-2-md">
                          We engineer the future of industrial performance
                        </h2>
                      </div>
                    </div>
                    <div className="the-solution-mobile-video-wrapper">
                      <div className="the-solution-mobile-video w-embed">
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
                            poster="https://cdn.prod.website-files.com/68e8e0e331c43752caa6f5a4/696fb219f41f7fbf75fd8db7_gripper.avif"
                          >
                            <source
                              src="https://player.vimeo.com/progressive_redirect/playback/1156496113/rendition/720p/file.mp4%20%28720p%29.mp4?loc=external&signature=77ff2f57f8061fe9910006df8c8bcba6d298b3f5aed50f47c23aec59bd8c5cdf"
                              data-wf-ignore="true"
                            />
                          </video>
                        </div>
                      </div>
                    </div>
                    <div style={{ marginTop: "2rem" }}></div>
                    <div
                      className="solution_content-item"
                      style={{
                        width: "100%",
                        backgroundColor: "#ffffff",
                        overflow: "hidden",
                        borderRadius: "16px",
                      }}
                    >
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(2, 1fr)",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            width: "100%",
                            padding: "3rem 1.5rem",
                            textAlign: "center",
                            borderRight: "1px dashed rgba(0,0,0,0.1)",
                            borderBottom: "1px dashed rgba(0,0,0,0.1)",
                          }}
                        >
                          <h3
                            className="t-heading-3-md"
                            style={{
                              color: "#C6203F",
                              marginBottom: "0.5rem",
                              fontWeight: "700",
                            }}
                          >
                            1976
                          </h3>
                          <p
                            className="t-paragraph-3-rg"
                            style={{
                              color: "#C6203F",
                              opacity: 0.8,
                              lineHeight: "1.4",
                              margin: 0,
                            }}
                          >
                            Founded by
                            <br />
                            T.M. Lalani
                          </p>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            width: "100%",
                            padding: "3rem 1.5rem",
                            textAlign: "center",
                            borderBottom: "1px dashed rgba(0,0,0,0.1)",
                          }}
                        >
                          <h3
                            className="t-heading-3-md"
                            style={{
                              color: "#C6203F",
                              marginBottom: "0.5rem",
                              fontWeight: "700",
                            }}
                          >
                            50+
                          </h3>
                          <p
                            className="t-paragraph-3-rg"
                            style={{
                              color: "#C6203F",
                              opacity: 0.8,
                              lineHeight: "1.4",
                              margin: 0,
                            }}
                          >
                            Countries
                            <br />
                            served
                          </p>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            width: "100%",
                            padding: "3rem 1.5rem",
                            textAlign: "center",
                            borderRight: "1px dashed rgba(0,0,0,0.1)",
                            borderBottom: "1px dashed rgba(0,0,0,0.1)",
                          }}
                        >
                          <h3
                            className="t-heading-3-md"
                            style={{
                              color: "#C6203F",
                              marginBottom: "0.5rem",
                              fontWeight: "700",
                            }}
                          >
                            6
                          </h3>
                          <p
                            className="t-paragraph-3-rg"
                            style={{
                              color: "#C6203F",
                              opacity: 0.8,
                              lineHeight: "1.4",
                              margin: 0,
                            }}
                          >
                            Continents
                            <br />
                            reached
                          </p>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            width: "100%",
                            padding: "3rem 1.5rem",
                            textAlign: "center",
                            borderRight: "1px dashed rgba(0,0,0,0.1)",
                            borderBottom: "1px dashed rgba(0,0,0,0.1)",
                          }}
                        >
                          <h3
                            className="t-heading-3-md"
                            style={{
                              color: "#C6203F",
                              marginBottom: "0.5rem",
                              fontWeight: "700",
                            }}
                          >
                            1,000+
                          </h3>
                          <p
                            className="t-paragraph-3-rg"
                            style={{
                              color: "#C6203F",
                              opacity: 0.8,
                              lineHeight: "1.4",
                              margin: 0,
                            }}
                          >
                            Employees
                            <br />
                            company-wide
                          </p>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            width: "100%",
                            padding: "3rem 1.5rem",
                            textAlign: "center",
                            borderRight: "1px dashed rgba(0,0,0,0.1)",
                            borderBottom: "1px dashed rgba(0,0,0,0.1)",
                          }}
                        >
                          <h3
                            className="t-heading-3-md"
                            style={{
                              color: "#C6203F",
                              marginBottom: "0.5rem",
                              fontWeight: "700",
                            }}
                          >
                            10M+
                          </h3>
                          <p
                            className="t-paragraph-3-rg"
                            style={{
                              color: "#C6203F",
                              opacity: 0.8,
                              lineHeight: "1.4",
                              margin: 0,
                            }}
                          >
                            Units shipped
                            <br />
                            per year
                          </p>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            width: "100%",
                            padding: "3rem 1.5rem",
                            textAlign: "center",
                          }}
                        >
                          <h3
                            className="t-heading-3-md"
                            style={{
                              color: "#C6203F",
                              marginBottom: "0.5rem",
                              fontWeight: "700",
                            }}
                          >
                            200K
                          </h3>
                          <p
                            className="t-paragraph-3-rg"
                            style={{
                              color: "#C6203F",
                              opacity: 0.8,
                              lineHeight: "1.4",
                              margin: 0,
                            }}
                          >
                            Sq ft of
                            <br />
                            facilities
                          </p>
                        </div>
                      </div>
                    </div>
                    <div style={{ marginTop: "2rem" }}></div>
                    <a href="#" className="btn-icon-link w-inline-block">
                      <div className="btn-icon-content is-medium is-black">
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
            </div>
          </section>
          <section
            className="global-presence-section"
            style={{ backgroundColor: "#ffffff" }}
          >
            <div className="padding-global padding-section-medium">
              <div className="container-large">
                <div className="team-heading" style={{ paddingBottom: "4rem" }}>
                  <div className="team-heading-left">
                    <div
                      className="label"
                      style={{
                        backgroundColor: "#C6203F",
                        color: "#000",
                        padding: "0.5rem 1rem",
                        borderRadius: "4px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        width: "fit-content",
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
                        GLOBAL PRESENCE
                      </div>
                    </div>
                    <h2
                      className="t-heading-3-md"
                      style={{ marginTop: "1rem" }}
                    >
                      Engineered in India, Served Worldwide. All under one roof
                      of standards — 200,000 sq ft strong.
                    </h2>
                  </div>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                    gap: "3rem",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "1.5rem",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        aspectRatio: "4/3",
                        backgroundColor: "#111",
                      }}
                    >
                      <img
                        src="/assets/indication/offices/IILIndicationInstrumentsLtd.webp"
                        loading="lazy"
                        alt="Indication Instruments Ltd. Plant – 1"
                        sizes="100vw"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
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
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.25rem",
                      }}
                    >
                      <div className="t-heading-6-rg">
                        Indication Instruments Ltd. Plant – 1
                      </div>
                      <div
                        className="t-paragraph-3-rg"
                        style={{ opacity: 0.6 }}
                      >
                        India
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "1.5rem",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        aspectRatio: "4/3",
                        backgroundColor: "#111",
                      }}
                    >
                      <img
                        src="/assets/indication/offices/IILNewManufacturingPlant-2.webp"
                        loading="lazy"
                        alt="IIL New Manufacturing Plant - 2"
                        sizes="100vw"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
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
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.25rem",
                      }}
                    >
                      <div className="t-heading-6-rg">
                        IIL New Manufacturing Plant - 2
                      </div>
                      <div
                        className="t-paragraph-3-rg"
                        style={{ opacity: 0.6 }}
                      >
                        India
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "1.5rem",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        aspectRatio: "4/3",
                        backgroundColor: "#111",
                      }}
                    >
                      <img
                        src="/assets/indication/offices/IILNewManufacturingPlant-3.webp"
                        loading="lazy"
                        alt="IIL Tech. Centre Faridabad"
                        sizes="100vw"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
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
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.25rem",
                      }}
                    >
                      <div className="t-heading-6-rg">
                        IIL Tech. Centre Faridabad
                      </div>
                      <div
                        className="t-paragraph-3-rg"
                        style={{ opacity: 0.6 }}
                      >
                        India
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "1.5rem",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        aspectRatio: "4/3",
                        backgroundColor: "#111",
                      }}
                    >
                      <img
                        src="/assets/indication/offices/IILNewManufacturingPlant-4.webp"
                        loading="lazy"
                        alt="IIL Tech. Centre Bengaluru"
                        sizes="100vw"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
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
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.25rem",
                      }}
                    >
                      <div className="t-heading-6-rg">
                        IIL Tech. Centre Bengaluru
                      </div>
                      <div
                        className="t-paragraph-3-rg"
                        style={{ opacity: 0.6 }}
                      >
                        India
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section data-theme="dark" className="case-studies-section">
            <div
              className="case-studies_component"
              style={{ padding: "4rem 0" }}
            >
              <div className="padding-global">
                <div className="container-large">
                  <div className="case-studies-heading-grid">
                    <div className="case-studies-heading">
                      <h2 className="t-heading-3-md">
                        Four markets, seventeen vehicle classes, one set of
                        standards.
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="case-studies-slider-wrapper"
                style={{ marginTop: "-2rem" }}
              >
                <div className="case-studies-slider swiper w-dyn-list">
                  <div
                    role="list"
                    className="case-studies-slider-wrapper swiper-wrapper w-dyn-items"
                  >
                    <div
                      role="listitem"
                      className="case-studies-slider-slide swiper-slide w-dyn-item"
                    >
                      <div
                        className="case-studies-slider-slide_component"
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "2rem",
                          padding: "2rem",
                          background: "var(--color--black)",
                        }}
                      >
                        <h3
                          className="t-heading-3-md"
                          style={{
                            textAlign: "left",
                            margin: 0,
                            color: "white",
                          }}
                        >
                          Automotive
                        </h3>
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(3, 1fr)",
                            gap: "1rem",
                            width: "100%",
                            maxWidth: "1250px",
                            margin: "0 auto",
                          }}
                        >
                          <div
                            style={{
                              position: "relative",
                              width: "100%",
                              aspectRatio: "1/1",
                            }}
                          >
                            <img
                              src="https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400&h=300&fit=crop&auto=format"
                              data-slot="Bus"
                              loading="lazy"
                              alt="Bus"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background:
                                  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 50%)",
                                pointerEvents: "none",
                              }}
                            ></div>
                            <div
                              style={{
                                position: "absolute",
                                bottom: "16px",
                                left: "16px",
                                right: "16px",
                                zIndex: 10,
                              }}
                            >
                              <div
                                className="t-heading-5-rg"
                                style={{ color: "white" }}
                              >
                                Bus
                              </div>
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

                          <div
                            style={{
                              position: "relative",
                              width: "100%",
                              aspectRatio: "1/1",
                            }}
                          >
                            <img
                              src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&h=300&fit=crop&auto=format"
                              data-slot="Truck"
                              loading="lazy"
                              alt="Truck"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background:
                                  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 50%)",
                                pointerEvents: "none",
                              }}
                            ></div>
                            <div
                              style={{
                                position: "absolute",
                                bottom: "16px",
                                left: "16px",
                                right: "16px",
                                zIndex: 10,
                              }}
                            >
                              <div
                                className="t-heading-5-rg"
                                style={{ color: "white" }}
                              >
                                Truck
                              </div>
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

                          <div
                            style={{
                              position: "relative",
                              width: "100%",
                              aspectRatio: "1/1",
                            }}
                          >
                            <img
                              src="https://images.unsplash.com/photo-1626149637281-4e227308da18?w=400&h=400&fit=crop&auto=format"
                              data-slot="Three Wheeler"
                              loading="lazy"
                              alt="Three Wheeler"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background:
                                  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 50%)",
                                pointerEvents: "none",
                              }}
                            ></div>
                            <div
                              style={{
                                position: "absolute",
                                bottom: "16px",
                                left: "16px",
                                right: "16px",
                                zIndex: 10,
                              }}
                            >
                              <div
                                className="t-heading-5-rg"
                                style={{ color: "white" }}
                              >
                                Three Wheeler
                              </div>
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
                      </div>
                    </div>

                    <div
                      role="listitem"
                      className="case-studies-slider-slide swiper-slide w-dyn-item"
                    >
                      <div
                        className="case-studies-slider-slide_component"
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "2rem",
                          padding: "2rem",
                          background: "var(--color--black)",
                        }}
                      >
                        <h3
                          className="t-heading-3-md"
                          style={{
                            textAlign: "left",
                            margin: 0,
                            color: "white",
                          }}
                        >
                          Off Road
                        </h3>
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(3, 1fr)",
                            gap: "1rem",
                            width: "100%",
                            maxWidth: "1250px",
                            margin: "0 auto",
                          }}
                        >
                          <div
                            style={{
                              position: "relative",
                              width: "100%",
                              aspectRatio: "1/1",
                            }}
                          >
                            <img
                              src="https://images.unsplash.com/photo-1530267981375-f0de937f5f13?w=400&h=300&fit=crop&auto=format"
                              data-slot="Farm Tractor"
                              loading="lazy"
                              alt="Farm Tractor"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background:
                                  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 50%)",
                                pointerEvents: "none",
                              }}
                            ></div>
                            <div
                              style={{
                                position: "absolute",
                                bottom: "16px",
                                left: "16px",
                                right: "16px",
                                zIndex: 10,
                              }}
                            >
                              <div
                                className="t-heading-5-rg"
                                style={{ color: "white" }}
                              >
                                Farm Tractor
                              </div>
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

                          <div
                            style={{
                              position: "relative",
                              width: "100%",
                              aspectRatio: "1/1",
                            }}
                          >
                            <img
                              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop&auto=format"
                              data-slot="Construction"
                              loading="lazy"
                              alt="Construction"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background:
                                  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 50%)",
                                pointerEvents: "none",
                              }}
                            ></div>
                            <div
                              style={{
                                position: "absolute",
                                bottom: "16px",
                                left: "16px",
                                right: "16px",
                                zIndex: 10,
                              }}
                            >
                              <div
                                className="t-heading-5-rg"
                                style={{ color: "white" }}
                              >
                                Construction
                              </div>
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

                          <div
                            style={{
                              position: "relative",
                              width: "100%",
                              aspectRatio: "1/1",
                            }}
                          >
                            <img
                              src="https://images.unsplash.com/photo-1697163253622-91902b24a271?w=400&h=400&fit=crop&auto=format"
                              data-slot="Forklift"
                              loading="lazy"
                              alt="Forklift"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background:
                                  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 50%)",
                                pointerEvents: "none",
                              }}
                            ></div>
                            <div
                              style={{
                                position: "absolute",
                                bottom: "16px",
                                left: "16px",
                                right: "16px",
                                zIndex: 10,
                              }}
                            >
                              <div
                                className="t-heading-5-rg"
                                style={{ color: "white" }}
                              >
                                Forklift
                              </div>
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

                          <div
                            style={{
                              position: "relative",
                              width: "100%",
                              aspectRatio: "1/1",
                            }}
                          >
                            <img
                              src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop&auto=format"
                              data-slot="Marine"
                              loading="lazy"
                              alt="Marine"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background:
                                  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 50%)",
                                pointerEvents: "none",
                              }}
                            ></div>
                            <div
                              style={{
                                position: "absolute",
                                bottom: "16px",
                                left: "16px",
                                right: "16px",
                                zIndex: 10,
                              }}
                            >
                              <div
                                className="t-heading-5-rg"
                                style={{ color: "white" }}
                              >
                                Marine
                              </div>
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
                      </div>
                    </div>

                    <div
                      role="listitem"
                      className="case-studies-slider-slide swiper-slide w-dyn-item"
                    >
                      <div
                        className="case-studies-slider-slide_component"
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "2rem",
                          padding: "2rem",
                          background: "var(--color--black)",
                        }}
                      >
                        <h3
                          className="t-heading-3-md"
                          style={{
                            textAlign: "left",
                            margin: 0,
                            color: "white",
                          }}
                        >
                          Speciality
                        </h3>
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(3, 1fr)",
                            gap: "1rem",
                            width: "100%",
                            maxWidth: "1250px",
                            margin: "0 auto",
                          }}
                        >
                          <div
                            style={{
                              position: "relative",
                              width: "100%",
                              aspectRatio: "1/1",
                            }}
                          >
                            <img
                              src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400&h=300&fit=crop&auto=format"
                              data-slot="EV"
                              loading="lazy"
                              alt="EV"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background:
                                  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 50%)",
                                pointerEvents: "none",
                              }}
                            ></div>
                            <div
                              style={{
                                position: "absolute",
                                bottom: "16px",
                                left: "16px",
                                right: "16px",
                                zIndex: 10,
                              }}
                            >
                              <div
                                className="t-heading-5-rg"
                                style={{ color: "white" }}
                              >
                                EV
                              </div>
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

                          <div
                            style={{
                              position: "relative",
                              width: "100%",
                              aspectRatio: "1/1",
                            }}
                          >
                            <img
                              src="https://images.unsplash.com/photo-1487875961445-47a00398c267?w=400&h=400&fit=crop&auto=format"
                              data-slot="Hydrogen"
                              loading="lazy"
                              alt="Hydrogen"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background:
                                  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 50%)",
                                pointerEvents: "none",
                              }}
                            ></div>
                            <div
                              style={{
                                position: "absolute",
                                bottom: "16px",
                                left: "16px",
                                right: "16px",
                                zIndex: 10,
                              }}
                            >
                              <div
                                className="t-heading-5-rg"
                                style={{ color: "white" }}
                              >
                                Hydrogen
                              </div>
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

                          <div
                            style={{
                              position: "relative",
                              width: "100%",
                              aspectRatio: "1/1",
                            }}
                          >
                            <img
                              src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=400&h=300&fit=crop&auto=format"
                              data-slot="Aircraft"
                              loading="lazy"
                              alt="Aircraft"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background:
                                  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 50%)",
                                pointerEvents: "none",
                              }}
                            ></div>
                            <div
                              style={{
                                position: "absolute",
                                bottom: "16px",
                                left: "16px",
                                right: "16px",
                                zIndex: 10,
                              }}
                            >
                              <div
                                className="t-heading-5-rg"
                                style={{ color: "white" }}
                              >
                                Aircraft
                              </div>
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

                          <div
                            style={{
                              position: "relative",
                              width: "100%",
                              aspectRatio: "1/1",
                            }}
                          >
                            <img
                              src="https://images.unsplash.com/photo-1714381634802-5951069bd792?w=400&h=400&fit=crop&auto=format"
                              data-slot="Defence"
                              loading="lazy"
                              alt="Defence"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background:
                                  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 50%)",
                                pointerEvents: "none",
                              }}
                            ></div>
                            <div
                              style={{
                                position: "absolute",
                                bottom: "16px",
                                left: "16px",
                                right: "16px",
                                zIndex: 10,
                              }}
                            >
                              <div
                                className="t-heading-5-rg"
                                style={{ color: "white" }}
                              >
                                Defence
                              </div>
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

                          <div
                            style={{
                              position: "relative",
                              width: "100%",
                              aspectRatio: "1/1",
                            }}
                          >
                            <img
                              src="https://images.unsplash.com/photo-1629335493470-f22db7852d39?w=400&h=400&fit=crop&auto=format"
                              data-slot="Lawn Mower"
                              loading="lazy"
                              alt="Lawn Mower"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background:
                                  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 50%)",
                                pointerEvents: "none",
                              }}
                            ></div>
                            <div
                              style={{
                                position: "absolute",
                                bottom: "16px",
                                left: "16px",
                                right: "16px",
                                zIndex: 10,
                              }}
                            >
                              <div
                                className="t-heading-5-rg"
                                style={{ color: "white" }}
                              >
                                Lawn Mower
                              </div>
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
                      </div>
                    </div>

                    <div
                      role="listitem"
                      className="case-studies-slider-slide swiper-slide w-dyn-item"
                    >
                      <div
                        className="case-studies-slider-slide_component"
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "2rem",
                          padding: "2rem",
                          background: "var(--color--black)",
                        }}
                      >
                        <h3
                          className="t-heading-3-md"
                          style={{
                            textAlign: "left",
                            margin: 0,
                            color: "white",
                          }}
                        >
                          Non Mobility
                        </h3>
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(3, 1fr)",
                            gap: "1rem",
                            width: "100%",
                            maxWidth: "1250px",
                            margin: "0 auto",
                          }}
                        >
                          <div
                            style={{
                              position: "relative",
                              width: "100%",
                              aspectRatio: "1/1",
                            }}
                          >
                            <img
                              src="https://images.unsplash.com/photo-1655165312002-9d781ad4046e?w=400&h=400&fit=crop&auto=format"
                              data-slot="Compressor"
                              loading="lazy"
                              alt="Compressor"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background:
                                  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 50%)",
                                pointerEvents: "none",
                              }}
                            ></div>
                            <div
                              style={{
                                position: "absolute",
                                bottom: "16px",
                                left: "16px",
                                right: "16px",
                                zIndex: 10,
                              }}
                            >
                              <div
                                className="t-heading-5-rg"
                                style={{ color: "white" }}
                              >
                                Compressor
                              </div>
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

                          <div
                            style={{
                              position: "relative",
                              width: "100%",
                              aspectRatio: "1/1",
                            }}
                          >
                            <img
                              src="https://images.unsplash.com/photo-1509390144018-eeaf65052242?w=400&h=400&fit=crop&auto=format"
                              data-slot="Genset"
                              loading="lazy"
                              alt="Genset"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background:
                                  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 50%)",
                                pointerEvents: "none",
                              }}
                            ></div>
                            <div
                              style={{
                                position: "absolute",
                                bottom: "16px",
                                left: "16px",
                                right: "16px",
                                zIndex: 10,
                              }}
                            >
                              <div
                                className="t-heading-5-rg"
                                style={{ color: "white" }}
                              >
                                Genset
                              </div>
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

                          <div
                            style={{
                              position: "relative",
                              width: "100%",
                              aspectRatio: "1/1",
                            }}
                          >
                            <img
                              src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=300&fit=crop&auto=format"
                              data-slot="Welding"
                              loading="lazy"
                              alt="Welding"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background:
                                  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 50%)",
                                pointerEvents: "none",
                              }}
                            ></div>
                            <div
                              style={{
                                position: "absolute",
                                bottom: "16px",
                                left: "16px",
                                right: "16px",
                                zIndex: 10,
                              }}
                            >
                              <div
                                className="t-heading-5-rg"
                                style={{ color: "white" }}
                              >
                                Welding
                              </div>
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
                      </div>
                    </div>
                  </div>
                </div>
                <div className="case-studies-slider-navigation">
                  <div className="case-studies-slider-navigation-item is-prev-button">
                    <div className="case-studies-slider-navigation-item-arrow w-embed">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="100%"
                        height="100%"
                        viewBox="0 0 18 18"
                        fill="none"
                        preserveAspectRatio="xMidYMid meet"
                        aria-hidden="true"
                        role="img"
                      >
                        <path
                          d="M6.37904 9.84513L14 9.84513V8.15487L6.37904 8.15487L8.27827 5.875H6.43901L4 8.70519V9.29481L6.43901 12.125H8.27827L6.37904 9.84513Z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="case-studies-slider-navigation-item is-next-button">
                    <div className="case-studies-slider-navigation-item-arrow w-embed">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="100%"
                        height="100%"
                        viewBox="0 0 18 18"
                        fill="none"
                        preserveAspectRatio="xMidYMid meet"
                        aria-hidden="true"
                        role="img"
                      >
                        <path
                          d="M11.621 9.84513L4 9.84513L4 8.15487L11.621 8.15487L9.72173 5.875H11.561L14 8.70519V9.29481L11.561 12.125H9.72173L11.621 9.84513Z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-embed w-script">
                <style
                  dangerouslySetInnerHTML={{
                    __html:
                      "\n.case-studies-slider .swiper-slide {\n  transition: transform 0.6s cubic-bezier(0.42, 0, 0.2, 1), opacity 0.6s cubic-bezier(0.42, 0, 0.2, 1);\n  opacity: 0.5;\n}\n.case-studies-slider .swiper-slide-active {\n  opacity: 1;\n}\n",
                  }}
                />
              </div>
            </div>
          </section>

          <FaqSection />
        </main>
        <footer data-theme="light" className="footer-section">
          <div className="footer-top">
            <div
              id="w-node-_0a13feda-581c-2b2b-0a8e-8756bb3923ce-bb3923cc"
              className="footer-top-brand"
            >
              <img
                src="/assets/indication/logo.png"
                alt="Indication Instruments Logo"
                className="navbar14_logo"
                style={{
                  backgroundColor: "white",
                  padding: "6px",
                  borderRadius: "6px",
                  maxHeight: "80px",
                  width: "auto",
                  objectFit: "contain",
                }}
              />
              <div className="t-heading-5-md">
                Engineering the Intelligence <br />
                Behind Every Journey.
              </div>
              <div
                className="footer-contact-details"
                style={{
                  marginTop: "2rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <a
                  href="tel:+911294195300"
                  style={{
                    backgroundColor: "#111",
                    padding: "12px 16px",
                    borderRadius: "8px",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.7)",
                    textDecoration: "none",
                    display: "inline-block",
                    width: "fit-content",
                    fontSize: "14px",
                  }}
                >
                  +91 129 4195300
                </a>
                <a
                  href="mailto:contact@indicationinstruments.com"
                  style={{
                    backgroundColor: "#111",
                    padding: "12px 16px",
                    borderRadius: "8px",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.7)",
                    textDecoration: "none",
                    display: "inline-block",
                    width: "fit-content",
                    fontSize: "14px",
                  }}
                >
                  contact@indicationinstruments.com
                </a>
                <a
                  href="https://maps.google.com/?q=Plot+No.+19,+Sector+6,+Faridabad+121006,+Haryana+India"
                  target="_blank"
                  style={{
                    backgroundColor: "#111",
                    padding: "12px 16px",
                    borderRadius: "8px",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.7)",
                    textDecoration: "none",
                    display: "inline-block",
                    width: "fit-content",
                    fontSize: "14px",
                  }}
                >
                  Plot No. 19, Sector 6, Faridabad 121006, Haryana · India
                </a>
              </div>
            </div>
            <div
              id="w-node-_0a13feda-581c-2b2b-0a8e-8756bb3923d4-bb3923cc"
              className="footer-top-navigation"
            >
              <div className="footer-top-navigation-column">
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content _w-auto is-footer">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text lowercase"
                      >
                        Digital Displays
                      </span>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg _w-full is-footer"
                    />
                  </div>
                </a>
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content _w-auto is-footer">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text lowercase"
                      >
                        Instrument Clusters
                      </span>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg _w-full is-footer"
                    />
                  </div>
                </a>
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content _w-auto is-footer">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text lowercase"
                      >
                        Gauges
                      </span>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg _w-full is-footer"
                    />
                  </div>
                </a>
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content _w-auto is-footer">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text lowercase"
                      >
                        Sensors & Switches
                      </span>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg _w-full is-footer"
                    />
                  </div>
                </a>
              </div>
              <div className="footer-top-navigation-column">
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content _w-auto is-footer">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text lowercase"
                      >
                        Company Profile
                      </span>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg _w-full is-footer"
                    />
                  </div>
                </a>
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content _w-auto is-footer">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text lowercase"
                      >
                        Blog
                      </span>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg _w-full is-footer"
                    />
                  </div>
                </a>
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content _w-auto is-footer">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text lowercase"
                      >
                        Market
                      </span>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg _w-full is-footer"
                    />
                  </div>
                </a>
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content _w-auto is-footer">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text lowercase"
                      >
                        Technology
                      </span>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg _w-full is-footer"
                    />
                  </div>
                </a>
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content _w-auto is-footer">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text lowercase"
                      >
                        Career
                      </span>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg _w-full is-footer"
                    />
                  </div>
                </a>
              </div>
              <div
                id="w-node-_0a13feda-581c-2b2b-0a8e-8756bb3923ef-bb3923cc"
                className="footer-top-navigation-column span-2"
              >
                <a href="#" className="btn-icon-link _w-full w-inline-block">
                  <div className="btn-icon-content">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text"
                      >
                        Talk to our Team
                      </span>
                    </div>
                    <div data-icon-size="normal" className="btn-icon-icon">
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
            <div
              id="w-node-_0a13feda-581c-2b2b-0a8e-8756bb392400-bb3923cc"
              className="footer-top-newsletter"
            >
              <div className="form-block w-form">
                <form
                  id="email-form"
                  name="email-form"
                  data-name="Email Form"
                  method="get"
                  className="newsletter-form"
                  data-wf-page-id="690345facff0cc74e96f02ac"
                  data-wf-element-id="0a13feda-581c-2b2b-0a8e-8756bb392404"
                  data-turnstile-sitekey="0x4AAAAAAAQTptj2So4dx43e"
                >
                  <input
                    className="newsletter-form-input w-input"
                    maxLength={256}
                    name="email"
                    data-name="Email"
                    placeholder="Your work email"
                    type="email"
                    id="email"
                    required
                  />
                  <div className="newsletter-form-button-wrapper">
                    <input
                      type="submit"
                      data-wait="Please wait..."
                      aria-label="Newsletter"
                      className="newsletter-form-button w-button"
                      defaultValue=""
                    />
                    <button
                      data-w-id="7aebad65-dc75-a2d7-24ef-6c2875ff7861"
                      aria-label="Newsletter"
                      className="button-block-13 newsletter-button"
                    >
                      <div className="button-icon-wrap-13">
                        <div className="button-text-13-icon w-embed">
                          <svg
                            width={9}
                            height={6}
                            viewBox="0 0 9 6"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M7.00915 3.38784L0 3.38784L0 1.94549L7.00915 1.94549L5.50853 0L6.96177 0L8.88889 2.41509V2.91824L6.96177 5.33333H5.50853L7.00915 3.38784Z"
                              fill="#0C0C0C"
                            />
                          </svg>
                        </div>
                        <div className="button-text-13-icon is-absolute w-embed">
                          <svg
                            width={9}
                            height={6}
                            viewBox="0 0 9 6"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M7.00915 3.38784L0 3.38784L0 1.94549L7.00915 1.94549L5.50853 0L6.96177 0L8.88889 2.41509V2.91824L6.96177 5.33333H5.50853L7.00915 3.38784Z"
                              fill="#0C0C0C"
                            />
                          </svg>
                        </div>
                      </div>
                    </button>
                  </div>
                </form>
                <p className="t-paragraph-5-rg opacity-40">
                  By providing this information, you agree to be kept informed
                  about Indication products and services.
                </p>
                <div className="w-embed w-script" />
                <div className="success-message w-form-done">
                  <div>Thank you! Your submission has been received!</div>
                </div>
                <div className="error-text hide w-form-fail">
                  <div>
                    Oops! Something went wrong while submitting the form.
                  </div>
                </div>
              </div>
              <div className="t-paragraph-2-rg">
                Get the latest research insights, product updates, and
                application tips.
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div
              id="w-node-_0a13feda-581c-2b2b-0a8e-8756bb392413-bb3923cc"
              className="footer-bottom-left"
            >
              <a
                aria-label="Linkedin"
                href="https://www.linkedin.com/company/indication/"
                target="_blank"
                className="footer-link bottom is-social w-inline-block"
              >
                <div className="icon-embed-xsmall w-embed">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="100%"
                    height="100%"
                    viewBox="0 0 24 24"
                    fill="none"
                    preserveAspectRatio="xMidYMid meet"
                    aria-hidden="true"
                    role="img"
                  >
                    <path
                      d="M18.8571 4H5.13929C4.51071 4 4 4.51786 4 5.15357V18.8464C4 19.4821 4.51071 20 5.13929 20H18.8571C19.4857 20 20 19.4821 20 18.8464V5.15357C20 4.51786 19.4857 4 18.8571 4ZM8.83571 17.7143H6.46429V10.0786H8.83929V17.7143H8.83571ZM7.65 9.03571C6.88929 9.03571 6.275 8.41786 6.275 7.66071C6.275 6.90357 6.88929 6.28571 7.65 6.28571C8.40714 6.28571 9.025 6.90357 9.025 7.66071C9.025 8.42143 8.41071 9.03571 7.65 9.03571ZM17.725 17.7143H15.3536V14C15.3536 13.1143 15.3357 11.975 14.1214 11.975C12.8857 11.975 12.6964 12.9393 12.6964 13.9357V17.7143H10.325V10.0786H12.6V11.1214H12.6321C12.95 10.5214 13.725 9.88929 14.8786 9.88929C17.2786 9.88929 17.725 11.4714 17.725 13.5286V17.7143Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
              </a>
              <a
                aria-label="YouTube"
                href="https://www.youtube.com/@indication"
                target="_blank"
                className="footer-link bottom is-social w-inline-block"
              >
                <div className="icon-embed-xsmall w-embed">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="100%"
                    height="100%"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    preserveAspectRatio="xMidYMid meet"
                    aria-hidden="true"
                    role="img"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </div>
              </a>
              <a
                href="/privacy"
                className="btn-icon-link _w-auto w-inline-block"
              >
                <div className="btn-icon-content _w-auto is-footer">
                  <div className="btn-icon-content__mask">
                    <span
                      data-button-anim-target
                      className="btn-icon-content__text lowercase bottom"
                    >
                      Privacy Policy
                    </span>
                  </div>
                  <div
                    data-button-anim-target
                    className="btn-icon-content__bg _w-full is-footer"
                  />
                </div>
              </a>
              <a href="/terms" className="btn-icon-link _w-auto w-inline-block">
                <div className="btn-icon-content _w-auto is-footer">
                  <div className="btn-icon-content__mask">
                    <span
                      data-button-anim-target
                      className="btn-icon-content__text lowercase bottom"
                    >
                      Terms of Service
                    </span>
                  </div>
                  <div
                    data-button-anim-target
                    className="btn-icon-content__bg _w-full is-footer"
                  />
                </div>
              </a>
              <a
                href="/csr-policy"
                className="btn-icon-link _w-auto w-inline-block"
              >
                <div className="btn-icon-content _w-auto is-footer">
                  <div className="btn-icon-content__mask">
                    <span
                      data-button-anim-target
                      className="btn-icon-content__text lowercase bottom"
                    >
                      CSR Policy
                    </span>
                  </div>
                  <div
                    data-button-anim-target
                    className="btn-icon-content__bg _w-full is-footer"
                  />
                </div>
              </a>
              <a
                href="/cookie-policy"
                className="btn-icon-link _w-auto w-inline-block"
              >
                <div className="btn-icon-content _w-auto is-footer">
                  <div className="btn-icon-content__mask">
                    <span
                      data-button-anim-target
                      className="btn-icon-content__text lowercase bottom"
                    >
                      Cookie Policy
                    </span>
                  </div>
                  <div
                    data-button-anim-target
                    className="btn-icon-content__bg _w-full is-footer"
                  />
                </div>
              </a>
            </div>
            <div
              id="w-node-_0a13feda-581c-2b2b-0a8e-8756bb39241e-bb3923cc"
              className="footer-bottom-right"
            >
              <div className="is-date">
                <div className="opacity-40 t-paragraph-4-rg">
                  © <span className="copyright-year">2026</span> Indication. All
                  Rights Reserved.
                </div>
                <div className="opacity-40 t-paragraph-4-rg">
                  Developed and maintained by{" "}
                  <a
                    href="https://vichu.xyz/"
                    target="_blank"
                    className="basic-link"
                  >
                    X
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
        <div style={{ height: "40px", backgroundColor: "#0a0a0a" }}></div>
      </div>
      {/*≡ƒñÖ https://slater.app/17512.js*/}
      {/*Text animation script BACKUP
       */}
      {/*-----------------DISABLE SCROLL IN HERO-------------------*/}
      {/*-----------------HOME HERO & PROBLEM SECTION-------------------*/}
      {/*-----------------HOME SOLUTION SECTION-------------------*/}
      {/*-----------------HERO BUTTON ANIMATION-------------------*/}
      {/*----------------------HERO INSET---------------------*/}
    </>
  );
}
