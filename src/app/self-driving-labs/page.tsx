import React from "react";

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
        <div
          data-animation="default"
          data-reveal-group
          className="navbar14_component w-nav"
          data-easing2="ease"
          data-easing="ease"
          data-collapse="medium"
          data-w-id="2564de9d-aa3b-bdce-121f-50b4dfb3390f"
          role="banner"
          data-duration={400}
          data-distance="-2em"
        >
          <div className="navbar14_container" style={{ paddingLeft: "2rem", paddingRight: "2rem" }}>
            <a
              href="../privacy"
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
            <a href="../terms" className="btn-icon-link _w-auto w-inline-block">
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
            <a href="index" className="navbar14_logo-link w-nav-brand">
              <div className="navbar14_logo w-embed">
                <img
                  src="/assets/indication/logo.png"
                  alt="Indication Logo"
                  style={{ height: "32px", width: "auto" }}
                />
              </div>
            </a>
            <nav
              role="navigation"
              id="w-node-_2564de9d-aa3b-bdce-121f-50b4dfb33913-dfb3390f"
              className="navbar14_menu w-nav-menu"
            >
              <div className="navbar14_menu-link-wrapper">
                <div className="navbar14_menu-links">
                  <div
                    data-delay={200}
                    data-hover="true"
                    data-w-id="2564de9d-aa3b-bdce-121f-50b4dfb33916"
                    className="navbar14_menu-dropdown w-dropdown"
                  >
                    <div className="navbar14_dropdown-toggle w-dropdown-toggle">
                      <div>Platform</div>
                      <div className="dropdown-chevron is-nav w-embed">
                        <svg
                          width={7}
                          height={4}
                          viewBox="0 0 7 4"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M3.49611 4L0.496094 -4.76995e-08L6.49609 4.76837e-07L3.49611 4Z"
                            fill="currentColor"
                          />
                        </svg>
                      </div>
                    </div>
                    <nav className="navbar14_dropdown-list w-dropdown-list">
                      <a
                        href="platform/robot"
                        className="navbar14_dropdown-link w-dropdown-link"
                      >
                        Robot
                      </a>
                      <a
                        href="platform/tools"
                        className="navbar14_dropdown-link w-dropdown-link"
                      >
                        Tools
                      </a>
                      <a
                        href="platform/software"
                        className="navbar14_dropdown-link w-dropdown-link"
                      >
                        Software
                      </a>
                      <a
                        href="platform/ecosystem"
                        className="navbar14_dropdown-link w-dropdown-link"
                      >
                        Ecosystem
                      </a>
                    </nav>
                  </div>
                  <a href="customers" className="navbar14_link w-nav-link">
                    Customers
                  </a>
                  <a
                    href="self-driving-labs"
                    aria-current="page"
                    className="navbar14_link w-nav-link w--current"
                  >
                    Self-Driving Labs
                  </a>
                  <a href="blog" className="navbar14_link w-nav-link">
                    Blog
                  </a>
                  <a href="about" className="navbar14_link w-nav-link">
                    Company
                  </a>
                </div>
                <a
                  href="lets-talk"
                  className="btn-icon-link hide-desktop w-inline-block"
                >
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
            </nav>
            <div
              id="w-node-_2564de9d-aa3b-bdce-121f-50b4dfb3393c-dfb3390f"
              className="navbar14_button-wrapper hide-tablet"
            >
              <a href="lets-talk" className="btn-icon-link w-inline-block">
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
          <div className="hero-solution_group">
            <section
              data-theme-trigger="top"
              data-theme="light"
              className="home-hero is-static"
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
                        poster="/assets/gripper.avif"
                      >
                        <source
                          src="https://player.vimeo.com/progressive_redirect/playback/1156496113/rendition/1080p/file.mp4 (1080p).mp4?loc=external&signature=8c9da498215ddb2e2615ae8712e00286929c86cc389c3d295df4116580b3382e"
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
              <div className="home-hero_component has-inset">
                <div className="home-hero_top padding-global padding-section-large">
                  <div className="home-hero_row">
                    <div
                      id="w-node-_670d0ac8-3664-ebc0-3d99-db34e1518bb3-f7af6792"
                      className="home-hero_heading"
                    >
                      <div className="hero-heading-wrapper">
                        <h1
                          data-once
                          data-reveal="true"
                          className="t-heading-1-md"
                        >
                          Self-Driving Labs
                          <br />
                          for Biology
                          <br />
                        </h1>
                      </div>
                      <div
                        data-distance="-2em"
                        data-reveal-group
                        className="btn-group hide-tablet"
                      >
                        <a
                          href="lets-talk"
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
                  <div className="home-hero_buttons">
                    <div className="home-hero_sticky-button-wrapper padding-global padding-section-small">
                      <div
                        id="w-node-_670d0ac8-3664-ebc0-3d99-db34e1518bdc-f7af6792"
                        className="home-hero_sticky-button"
                      >
                        <div className="hide-tablet">
                          <a
                            href="#a-self-driving-lab"
                            className="button scroll-to w-inline-block"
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
                        id="w-node-_670d0ac8-3664-ebc0-3d99-db34e1518be8-f7af6792"
                        className="home-hero_subtext-text padding-bottom"
                      >
                        <p
                          data-once
                          data-reveal="true"
                          className="t-paragraph-1-rg"
                        >
                          The future of research is autonomous labs. SDLs turn
                          ideas into breakthroughs at a pace biology has never
                          seen before.
                        </p>
                      </div>
                      <div className="margin-top margin-24">
                        <a
                          href="lets-talk"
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
                          href="#sdl-lab"
                          className="button scroll-to w-inline-block"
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
            <div className="hero-50vh-spacer" />
            <section id="a-self-driving-lab" className="solution-section">
              <div className="solution_component is-static">
                <div data-theme="light" className="solution_content">
                  <div className="solution_content-left">
                    <div className="solution_left-sticky">
                      <div className="padding-global">
                        <div className="container-large">
                          <div className="solution_header">
                            <h2
                              data-once
                              data-reveal="true"
                              className="t-heading-1-md"
                            >
                              A Self-Driving Lab…
                              <br />
                            </h2>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="solution_content-right">
                    <div className="padding-global">
                      <div className="solution_items-wrapper">
                        <div className="solution_content-item">
                          <div className="solution_content-inner">
                            <div
                              data-reveal="true"
                              className="solution_content-text"
                            >
                              <p
                                data-once
                                data-reveal="true"
                                className="t-paragraph-1-rg"
                              >
                                A Self-Driving Lab (SDL) unites full lab
                                automation and Artificial Intelligence (AI) to
                                create a continuous, closed-loop experimentation
                                engine that generates an abundance of data and
                                biological discovery.
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="solution_content-item">
                          <div className="solution_content-inner">
                            <div className="solution_content-number">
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
                            <div
                              data-reveal="true"
                              className="solution_content-text"
                            >
                              <h3 className="t-heading-5-md">
                                Fully equipped and always ready
                              </h3>
                              <p className="t-paragraph-2-rg opacity-08">
                                A Self-Driving Lab comprises robots, lab
                                devices, software, AI, and third-party
                                integrations that create a closed-loop
                                experimentation platform capable of running for
                                long periods of time.
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="solution_content-item">
                          <div className="solution_content-inner">
                            <div className="solution_content-number">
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
                            <div
                              data-reveal="true"
                              className="solution_content-text"
                            >
                              <h3 className="t-heading-5-md">
                                Biologist-led science with flexible paths
                              </h3>
                              <p className="t-paragraph-2-rg opacity-08">
                                The biologist sets the goal, and the SDL builds
                                and evolves the experimentation pathway,
                                balancing human insight with AI-driven
                                exploration
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="the-solution-content-spacing-line" />
                        <div className="solution_content-item">
                          <div className="the-solution-content-item-inner">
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
                            <div
                              data-reveal="true"
                              className="the-solution-content-item-content"
                            >
                              <h3 className="t-heading-5-md">
                                Reliable performance, continuous operation
                              </h3>
                              <p className="t-paragraph-2-rg opacity-08">
                                The Self-Driving Lab operates with a high degree
                                of reliability, ensuring that high-quality data
                                is produced over days or weeks of continuous
                                operation.
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="the-solution-content-spacing-line" />
                        <div className="solution_content-item">
                          <div className="the-solution-content-item-inner">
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
                            <div
                              data-reveal="true"
                              className="the-solution-content-item-content"
                            >
                              <h3 className="t-heading-5-md">
                                Closed-loop learning that accelerates discovery
                              </h3>
                              <p className="t-paragraph-2-rg opacity-08">
                                The SDL reviews data as it emerges from the
                                experiment and uses AI to programmatically
                                adjust factors like timing, temperature, reagent
                                volumes, or culture conditions.
                              </p>
                            </div>
                          </div>
                        </div>
                        <a
                          href="lets-talk"
                          className="btn-icon-link w-inline-block"
                        >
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
                <div className="solution_bottom-spacer" />
              </div>
            </section>
          </div>
          <section
            id="sdl-lab"
            data-theme="dark"
            className="the-problem-section hide-desktop"
          >
            <div className="padding-global">
              <div className="container-large">
                <div className="padding-vertical padding-80">
                  <div className="the-solution-mobile_component">
                    <div className="the-problem-heading is-left">
                      <div className="max-width-768">
                        <h2
                          animated-text="true"
                          aria-label="A Self-Driving Lab…"
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="scroll"
                          className="t-heading-2-md"
                        >
                          A Self-Driving Lab…
                        </h2>
                        <div className="margin-top margin-small">
                          <p
                            data-speed={15}
                            aria-label="A Self-Driving Lab (SDL) unites full lab automation and Artificial Intelligence (AI) to create a continuous, closed-loop experimentation engine that generates an abundance of data and biological discovery."
                            data-colors="#DCDCDC,#C6203F,#0C0C0C"
                            data-trigger="once"
                            animated-text="true"
                            className="t-paragraph-2-rg"
                          >
                            A Self-Driving Lab (SDL) unites full lab automation
                            and Artificial Intelligence (AI) to create a
                            continuous, closed-loop experimentation engine that
                            generates an abundance of data and biological
                            discovery.
                          </p>
                        </div>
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
                            poster="/assets/gripper.avif"
                          >
                            <source
                              src="https://player.vimeo.com/progressive_redirect/playback/1156496113/rendition/1080p/file.mp4 (1080p).mp4?loc=external&signature=8c9da498215ddb2e2615ae8712e00286929c86cc389c3d295df4116580b3382e"
                              data-wf-ignore="true"
                            />
                          </video>
                        </div>
                      </div>
                    </div>
                    <div className="the-solution-mobile-items">
                      <div className="the-solution-mobile-item">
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
                        <h3
                          animated-text="true"
                          aria-label="Fully equipped and always ready"
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          data-speed={10}
                          className="t-heading-6-rg t-heading-4-rg-mobile"
                        >
                          Fully equipped and always ready
                        </h3>
                        <p
                          data-speed={15}
                          aria-label="A Self-Driving Lab comprises robots, lab devices, software, AI, and third-party integrations that create a closed-loop experimentation platform capable of running for long periods of time."
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          animated-text="true"
                          className="t-paragraph-2-rg"
                        >
                          A Self-Driving Lab comprises robots, lab devices,
                          software, AI, and third-party integrations that create
                          a closed-loop experimentation platform capable of
                          running for long periods of time.
                        </p>
                      </div>
                      <div className="the-solution-mobile-items-spacer" />
                      <div className="the-solution-mobile-item">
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
                        <h3
                          animated-text="true"
                          aria-label="Biologist-led science with flexible paths"
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          data-speed={10}
                          className="t-heading-6-rg t-heading-4-rg-mobile"
                        >
                          Biologist-led science with flexible paths
                        </h3>
                        <p
                          data-speed={15}
                          aria-label="The biologist sets the goal, and the SDL builds and evolves the experimentation pathway, balancing human insight with AI-driven exploration"
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          animated-text="true"
                          className="t-paragraph-2-rg"
                        >
                          The biologist sets the goal, and the SDL builds and
                          evolves the experimentation pathway, balancing human
                          insight with AI-driven exploration
                        </p>
                      </div>
                      <div className="the-solution-mobile-items-spacer" />
                      <div className="the-solution-mobile-item">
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
                        <h3
                          animated-text="true"
                          aria-label="Reliable performance, continuous operation"
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          data-speed={10}
                          className="t-heading-6-rg t-heading-4-rg-mobile"
                        >
                          Reliable performance, continuous operation
                        </h3>
                        <p
                          data-speed={15}
                          aria-label="The Self-Driving Lab operates with a high degree of reliability, ensuring that high-quality data is produced over days or weeks of continuous operation."
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          animated-text="true"
                          className="t-paragraph-2-rg"
                        >
                          The Self-Driving Lab operates with a high degree of
                          reliability, ensuring that high-quality data is
                          produced over days or weeks of continuous operation.
                        </p>
                      </div>
                      <div className="the-solution-mobile-items-spacer" />
                      <div className="the-solution-mobile-item">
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
                        <h3
                          animated-text="true"
                          aria-label="Closed-loop learning that accelerates discovery"
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          data-speed={10}
                          className="t-heading-6-rg t-heading-4-rg-mobile"
                        >
                          Closed-loop learning that accelerates discovery
                        </h3>
                        <p
                          data-speed={15}
                          aria-label="The SDL reviews data as it emerges from the experiment and uses AI to programmatically adjust factors like timing, temperature, reagent volumes, or culture conditions."
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          animated-text="true"
                          className="t-paragraph-2-rg"
                        >
                          The SDL reviews data as it emerges from the experiment
                          and uses AI to programmatically adjust factors like
                          timing, temperature, reagent volumes, or culture
                          conditions.
                        </p>
                      </div>
                      <div className="the-solution-mobile-items-spacer" />
                      <div className="the-solution-mobile-item">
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
                        <h3
                          animated-text="true"
                          aria-label="Results returned to the biologist"
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          data-speed={10}
                          className="t-heading-6-rg t-heading-4-rg-mobile"
                        >
                          Results returned to the biologist
                        </h3>
                        <p
                          data-speed={15}
                          aria-label="The SDL reviews data as it emerges from the experiment and uses AI to programmatically adjust factors like timing, temperature, reagent volumes, or culture conditions."
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          animated-text="true"
                          className="t-paragraph-2-rg"
                        >
                          When the experiment is complete, the Self-Driving Lab
                          provides a clear and comprehensive readout to the
                          biologist. Biologists evaluate the data and determine
                          the path forward.
                        </p>
                      </div>
                    </div>
                    <a
                      href="lets-talk"
                      className="btn-icon-link w-inline-block"
                    >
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
          <section data-theme="dark" className="for-biologists-section">
            <div className="padding-global">
              <div className="container-large">
                <div className="padding-vertical padding-160">
                  <div className="for-biologists_component">
                    <h2 data-reveal="true" className="heading-extra-big">
                      …Made for biologists
                    </h2>
                    <div className="for-biologists-content-wrapper">
                      <p data-reveal="true" className="t-heading-3-md">
                        Self-Driving Labs for biology are more than robots and
                        AI. They must account for biological variation, adapt
                        protocols as new data emerge, and experiment
                        continuously without supervision. A new class of
                        research infrastructure is needed to unlock an abundance
                        of biological discoveries.
                      </p>
                    </div>
                  </div>
                </div>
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
                  <div className="automated_border" />
                  <div className="automated_item">
                    <div data-reveal="true" className="automated_item-left">
                      <h3 className="t-heading-3-md">
                        Biologically aware by design
                      </h3>
                      <p className="t-paragraph-2-rg">
                        A Self-Driving Lab must sense and respond to biological
                        changes that traditional automation can’t detect.
                        <br />
                      </p>
                    </div>
                    <div
                      id="w-node-_667b442a-c3f5-5800-9e56-7c434b3069a9-f7af6792"
                      className="automated_item-mid"
                    >
                      <div className="automated_mid-media-wrapper">
                        <img
                          src="/assets/biologically-aware-by-design.webp"
                          loading="lazy"
                          width={283}
                          alt="Illustration of a self-driving lab system monitoring biological conditions and adapting experiments in real time"
                          className="automated_mid-media"
                        />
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
                              Tracks evaporation, temperature changes, culture
                              health, and more
                              <br />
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
                              Adapts in real time to protect experiment quality
                              <br />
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
                              Maintains accurate outcomes despite variation
                            </h3>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="automated_border" />
                  <div className="automated_item">
                    <div data-reveal="true" className="automated_item-left">
                      <h3 className="t-heading-3-md">
                        Protocols that evolve with the data
                      </h3>
                      <p className="t-paragraph-2-rg">
                        Closed-loop experimentation adjusts research parameters
                        in real-time so protocols evolve with new insights.
                        <br />
                      </p>
                    </div>
                    <div
                      id="w-node-_667b442a-c3f5-5800-9e56-7c434b3069f5-f7af6792"
                      className="automated_item-mid"
                    >
                      <div className="automated_mid-media-wrapper">
                        <img
                          src="/assets/protocols-that-evolve-with-the-data.webp"
                          loading="lazy"
                          width={283}
                          alt="Illustration of a self-driving lab using closed-loop data feedback to update experimental protocols over time"
                          className="automated_mid-media is-2"
                        />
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
                              AI updates timing, volumes, conditions, and steps
                              <br />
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
                              Adjusts within and across experiments as results
                              emerge
                              <br />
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
                              Keeps protocols flexible instead of holding
                              science back
                            </h3>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="automated_border" />
                  <div className="automated_item">
                    <div data-reveal="true" className="automated_item-left">
                      <h3 className="t-heading-3-md">
                        Fault tolerance that supports continuous operation
                      </h3>
                      <p className="t-paragraph-2-rg">
                        Continuous, 24/7 automation requires systems that
                        recover from failures and keep experiments running.
                        <br />
                      </p>
                    </div>
                    <div
                      id="w-node-_667b442a-c3f5-5800-9e56-7c434b306a41-f7af6792"
                      className="automated_item-mid"
                    >
                      <div className="automated_mid-media-wrapper">
                        <img
                          src="/assets/fault-tolerance-that-supports-continuous-operation.webp"
                          loading="lazy"
                          width={283}
                          alt="Diagram showing a self-driving lab system designed for fault tolerance and continuous experimental execution"
                          className="automated_mid-media"
                        />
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
                              Redundancy and error recovery are built in
                              <br />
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
                              Intelligent correction when conditions shift
                              <br />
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
                              Enables long-term experimentation at reasonable
                              cost
                            </h3>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <section className="sdl-table-section">
            <div className="padding-global">
              <div className="container-large">
                <div className="padding-vertical padding-160 no-padding-bottom">
                  <div className="sdl-table_component">
                    <div className="sdl-table-header">
                      <div
                        id="w-node-_4be14657-19ac-acc1-5ba1-cc287637641f-f7af6792"
                        className="sdl-table-header-heading is-full-width"
                      >
                        <h2 className="t-heading-3-md">
                          Self-assembling science
                        </h2>
                      </div>
                      <div
                        id="w-node-f6d15ad1-dc6e-09dc-edf9-78025016669a-f7af6792"
                        className="sdl-table-header-content"
                      >
                        <div className="t-paragraph-2-rg">
                          Self-Driving Labs for biology create a continuous
                          research loop: biologists design the protocol, the
                          automation platform executes it, AI adapts the
                          experiment in real time, and AI reviews results to
                          help decide what to do next. This is a new research
                          model that accelerates discovery with every iteration.
                        </div>
                      </div>
                    </div>
                    <div className="sdl-table-content">
                      <div
                        id="w-node-_55614fd8-cad5-e0fe-0c3b-3dde748baef1-f7af6792"
                        className="overview-pricing-table is-2col"
                      >
                        <div className="overview-pricing-table-col is-middle is-gray">
                          <div className="overview-pricing-table-features-heading h-32">
                            <div className="t-label-1-rg">Fully Automated</div>
                          </div>
                          <div className="overview-pricing-table-features-list">
                            <div className="overview-pricing-table-features-list-item">
                              <div>
                                <p className="t-paragraph2-rg">
                                  Machine-driven
                                </p>
                                <div className="overview-pricing-table-features-list-line" />
                              </div>
                            </div>
                            <div className="overview-pricing-table-features-list-item">
                              <div>
                                <p className="t-paragraph2-rg">
                                  Pre-defined protocols
                                </p>
                                <div className="overview-pricing-table-features-list-line" />
                              </div>
                            </div>
                            <div className="overview-pricing-table-features-list-item">
                              <div>
                                <p className="t-paragraph2-rg">
                                  Manages materials
                                </p>
                                <div className="overview-pricing-table-features-list-line" />
                              </div>
                            </div>
                            <div className="overview-pricing-table-features-list-item">
                              <div>
                                <p className="t-paragraph2-rg">Reliable</p>
                                <div className="overview-pricing-table-features-list-line" />
                              </div>
                            </div>
                            <div className="overview-pricing-table-features-list-item">
                              <div>
                                <p className="t-paragraph2-rg">
                                  Fully integrated
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div
                          id="w-node-_55614fd8-cad5-e0fe-0c3b-3dde748baf41-f7af6792"
                          className="overview-pricing-table-col is-pro is-blue"
                        >
                          <div className="overview-pricing-table-features-heading">
                            <div className="label is-black inline">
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
                                SDL for biology
                              </div>
                            </div>
                          </div>
                          <div className="overview-pricing-table-features-list">
                            <div className="overview-pricing-table-features-list-item">
                              <div className="table-features-row">
                                <div className="overview-pricing-table-features-list-item-check is-blue w-embed">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    width={24}
                                    height={24}
                                    fill="rgba(103,252,241,1)"
                                  >
                                    <path d="M11 11V5H13V11H19V13H13V19H11V13H5V11H11Z" />
                                  </svg>
                                </div>
                                <div>
                                  <p className="t-paragraph2-rg">AI-powered</p>
                                </div>
                              </div>
                            </div>
                            <div className="overview-pricing-table-features-list-item">
                              <div className="table-features-row">
                                <div className="overview-pricing-table-features-list-item-check w-embed">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    width={24}
                                    height={24}
                                    fill="rgba(103,252,241,1)"
                                  >
                                    <path d="M11 11V5H13V11H19V13H13V19H11V13H5V11H11Z" />
                                  </svg>
                                </div>
                                <div>
                                  <p className="t-paragraph2-rg">
                                    Closed-loop adaptation
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="overview-pricing-table-features-list-item">
                              <div className="table-features-row">
                                <div className="overview-pricing-table-features-list-item-check w-embed">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    width={24}
                                    height={24}
                                    fill="rgba(103,252,241,1)"
                                  >
                                    <path d="M11 11V5H13V11H19V13H13V19H11V13H5V11H11Z" />
                                  </svg>
                                </div>
                                <div>
                                  <p className="t-paragraph2-rg">
                                    Biologically aware
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="overview-pricing-table-features-list-item">
                              <div className="table-features-row">
                                <div className="overview-pricing-table-features-list-item-check w-embed">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    width={24}
                                    height={24}
                                    fill="rgba(103,252,241,1)"
                                  >
                                    <path d="M11 11V5H13V11H19V13H13V19H11V13H5V11H11Z" />
                                  </svg>
                                </div>
                                <div>
                                  <p className="t-paragraph2-rg">
                                    Fault-tolerant
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="overview-pricing-table-features-list-item">
                              <div className="table-features-row">
                                <div className="overview-pricing-table-features-list-item-check w-embed">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    width={24}
                                    height={24}
                                    fill="rgba(103,252,241,1)"
                                  >
                                    <path d="M11 11V5H13V11H19V13H13V19H11V13H5V11H11Z" />
                                  </svg>
                                </div>
                                <div>
                                  <p className="t-paragraph2-rg">
                                    Flexible integration
                                  </p>
                                </div>
                              </div>
                            </div>
                            <a
                              href="lets-talk"
                              className="btn-icon-link is-table w-inline-block"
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
                      <div className="sdl-table-content-img-wrapper">
                        <img
                          src="/assets/Union.svg"
                          loading="lazy"
                          alt=""
                          className="sdl-table-content-img"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="the-solution-section hide-tablet">
            <div>
              <div className="the-solution-content-wrapper">
                <div className="the-solution-header">
                  <h2 data-reveal="true" className="t-heading-1-md">
                    Indication Self-Driving Lab: Designed to empower discovery
                  </h2>
                </div>
              </div>
              <div className="the-solution-content-wrapper is-right">
                <div className="the-solution-content-item">
                  <div className="the-solution-content-item-inner">
                    <div className="the-solution-content-item-content">
                      <p data-reveal="true" className="t-paragraph-1-rg">
                        Indication is building the first SDL platform for
                        biology. It is built by biologists for biologists, with
                        the tools, integrations, flexibility, and scalability
                        that empower biologists to discover more.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="the-solution-content-item">
                  <div className="the-solution-content-item-inner">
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
                    <div
                      data-reveal="true"
                      className="the-solution-content-item-content"
                    >
                      <h3 className="t-heading-5-md">Built for biologists</h3>
                      <p className="t-paragraph-2-rg opacity-08">
                        Indication prioritizes usability, workflows built in the
                        language of biology, and the ability to easily integrate
                        with other critical lab technologies.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="the-solution-content-spacing-line" />
                <div className="the-solution-content-item">
                  <div className="the-solution-content-item-inner">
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
                    <div
                      data-reveal="true"
                      className="the-solution-content-item-content"
                    >
                      <h3 className="t-heading-5-md">
                        Rich capabilities out of the box
                      </h3>
                      <p className="t-paragraph-2-rg opacity-08">
                        Automate a wide range of biological workflows with a
                        growing toolkit. The platform capabilities expand over
                        time to support complex experimentation without custom
                        engineering or integration.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="the-solution-content-spacing-line" />
                <div className="the-solution-content-item">
                  <div className="the-solution-content-item-inner">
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
                    <div
                      data-reveal="true"
                      className="the-solution-content-item-content"
                    >
                      <h3 className="t-heading-5-md">
                        AI-ready and programmable
                      </h3>
                      <p className="t-paragraph-2-rg opacity-08">
                        Seamlessly integrate with AI models that can design,
                        refine, or optimize protocols in closed-loop
                        experimentation. Biologists can choose when and how to
                        apply AI.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="the-solution-content-spacing-line" />
                <div className="the-solution-content-item">
                  <div className="the-solution-content-item-inner">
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
                    <div
                      data-reveal="true"
                      className="the-solution-content-item-content"
                    >
                      <h3 className="t-heading-5-md">
                        Standardized and connected foundation
                      </h3>
                      <p className="t-paragraph-2-rg opacity-08">
                        Standardized protocol languages and hardware interfaces
                        support precise execution and reproducibility. A growing
                        ecosystem extends the Indication SDL over the long tail
                        of biological tools and methods.&nbsp;
                      </p>
                    </div>
                  </div>
                </div>
                <div className="the-solution-content-spacing-line" />
                <div className="the-solution-content-item">
                  <div className="the-solution-content-item-inner">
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
                    <div
                      data-reveal="true"
                      className="the-solution-content-item-content"
                    >
                      <h3 className="t-heading-5-md">Scalable by design</h3>
                      <p className="t-paragraph-2-rg opacity-08">
                        Indication brings a unique blend of cost efficiency,
                        throughput scalability, and ease of use, making advanced
                        automation accessible to more labs and teams.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="margin-top">
                  <a href="lets-talk" className="btn-icon-link w-inline-block">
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
            <div className="the-solution-video-wrapper">
              <div className="the-solution-video-bg">
                <div className="the-solution-video-text-left">
                  <p className="t-heading-2-md no-shrink">
                    A Complete Platform
                  </p>
                </div>
                <div className="the-solution-video-text-right">
                  <p className="t-heading-2-md no-shrink">
                    for Automated Biology
                  </p>
                </div>
                <div className="the-solution-video w-embed">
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
                      poster="/assets/gripper.avif"
                    >
                      <source
                        src="https://player.vimeo.com/progressive_redirect/playback/1156496113/rendition/1080p/file.mp4 (1080p).mp4?loc=external&signature=8c9da498215ddb2e2615ae8712e00286929c86cc389c3d295df4116580b3382e"
                        data-wf-ignore="true"
                      />
                    </video>
                  </div>
                </div>
                <div className="main-hero-bg-cover bg-opacity-06" />
              </div>
            </div>
            <div className="invisible-section">
              <div
                data-theme-trigger="top"
                data-theme="light"
                className="invisible-section-top"
              />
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
                    <div className="the-problem-heading is-left">
                      <div className="max-width-768">
                        <h2
                          animated-text="true"
                          aria-label="Powerful, reliable lab automation you can afford"
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="scroll"
                          className="t-heading-2-md"
                        >
                          Indication Self-Driving Lab: Designed to empower
                          discovery
                        </h2>
                        <div className="margin-top margin-small">
                          <p
                            data-speed={15}
                            aria-label="A Self-Driving Lab (SDL) unites full lab automation and Artificial Intelligence (AI) to create a continuous, closed-loop experimentation engine that generates an abundance of data and biological discovery."
                            data-colors="#DCDCDC,#C6203F,#0C0C0C"
                            data-trigger="once"
                            animated-text="true"
                            className="t-paragraph-2-rg"
                          >
                            Indication is building the first SDL platform for
                            biology. It is built by biologists for biologists,
                            with the tools, integrations, flexibility, and
                            scalability that empower biologists to discover
                            more.
                          </p>
                        </div>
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
                            poster="/assets/gripper.avif"
                          >
                            <source
                              src="https://player.vimeo.com/progressive_redirect/playback/1156496113/rendition/1080p/file.mp4 (1080p).mp4?loc=external&signature=8c9da498215ddb2e2615ae8712e00286929c86cc389c3d295df4116580b3382e"
                              data-wf-ignore="true"
                            />
                          </video>
                        </div>
                      </div>
                    </div>
                    <div className="the-solution-mobile-items">
                      <div className="the-solution-mobile-item">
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
                        <h3
                          animated-text="true"
                          aria-label="Built for biologists"
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          data-speed={10}
                          className="t-heading-6-rg t-heading-4-rg-mobile"
                        >
                          Built for biologists
                        </h3>
                        <p
                          data-speed={15}
                          aria-label="Indication prioritizes usability, workflows built in the language of biology, and the ability to easily integrate with other critical lab technologies."
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          animated-text="true"
                          className="t-paragraph-2-rg"
                        >
                          Indication prioritizes usability, workflows built in
                          the language of biology, and the ability to easily
                          integrate with other critical lab technologies.
                        </p>
                      </div>
                      <div className="the-solution-mobile-items-spacer" />
                      <div className="the-solution-mobile-item">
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
                        <h3
                          animated-text="true"
                          aria-label="Rich capabilities out of the box"
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          data-speed={10}
                          className="t-heading-6-rg t-heading-4-rg-mobile"
                        >
                          Rich capabilities out of the box
                        </h3>
                        <p
                          data-speed={15}
                          aria-label="Achieve precise, reproducible results every time with automation you can trust."
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          animated-text="true"
                          className="t-paragraph-2-rg"
                        >
                          Automate a wide range of biological workflows with a
                          growing toolkit. The platform capabilities expand over
                          time to support complex experimentation without custom
                          engineering or integration.
                        </p>
                      </div>
                      <div className="the-solution-mobile-items-spacer" />
                      <div className="the-solution-mobile-item">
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
                        <h3
                          animated-text="true"
                          aria-label="AI-ready and programmable"
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          data-speed={10}
                          className="t-heading-6-rg t-heading-4-rg-mobile"
                        >
                          AI-ready and programmable
                        </h3>
                        <p
                          data-speed={15}
                          aria-label="Seamlessly integrate with AI models that can design, refine, or optimize protocols in closed-loop experimentation. Biologists can choose when and how to apply AI."
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          animated-text="true"
                          className="t-paragraph-2-rg"
                        >
                          Seamlessly integrate with AI models that can design,
                          refine, or optimize protocols in closed-loop
                          experimentation. Biologists can choose when and how to
                          apply AI.
                        </p>
                      </div>
                      <div className="the-solution-mobile-items-spacer" />
                      <div className="the-solution-mobile-item">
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
                        <h3
                          animated-text="true"
                          aria-label="Standardized and connected foundation"
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          data-speed={10}
                          className="t-heading-6-rg t-heading-4-rg-mobile"
                        >
                          Standardized and connected foundation
                        </h3>
                        <p
                          data-speed={15}
                          aria-label="Standardized protocol languages and SDKs support precise execution and reproducibility. A growing ecosystem extends the Indication SDL over the long tail of biological tools and methods. "
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          animated-text="true"
                          className="t-paragraph-2-rg"
                        >
                          Standardized protocol languages and SDKs support
                          precise execution and reproducibility. A growing
                          ecosystem extends the Indication SDL over the long
                          tail of biological tools and methods.&nbsp;
                        </p>
                      </div>
                      <div className="the-solution-mobile-items-spacer" />
                      <div className="the-solution-mobile-item">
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
                        <h3
                          animated-text="true"
                          aria-label="Scalable by design"
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          data-speed={10}
                          className="t-heading-6-rg t-heading-4-rg-mobile"
                        >
                          Scalable by design
                        </h3>
                        <p
                          data-speed={15}
                          aria-label="Indication brings a unique blend of cost efficiency, throughput scalability, and ease of use, making advanced automation accessible to more labs and teams."
                          data-colors="#DCDCDC,#C6203F,#0C0C0C"
                          data-trigger="once"
                          animated-text="true"
                          className="t-paragraph-2-rg"
                        >
                          Indication brings a unique blend of cost efficiency,
                          throughput scalability, and ease of use, making
                          advanced automation accessible to more labs and teams.
                        </p>
                      </div>
                    </div>
                    <a
                      href="lets-talk"
                      className="btn-icon-link w-inline-block"
                    >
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
            id="overview"
            data-theme="dark"
            data-theme-trigger="top"
            className="robot-section is-lp"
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
                        <h2 className="t-heading-2-md">
                          The Self-Driving <br />
                          Lab platform
                        </h2>
                      </div>
                      <div className="team-heading-right">
                        <div className="t-paragraph-2-rg">
                          Indication has the only unified robotics, lab device,
                          and software platform architected to integrate with AI
                          and support the needs of biologists. Indication
                          supports SDLs out of the box.
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    id="overview-2"
                    className="scroll-anchor w-node-f410e037-84c8-4b3e-439a-49f816f60e08-f7af6792"
                  />
                </div>
              </div>
            </div>
            <div className="automated-platform-item-border" />
          </section>
          <section
            data-theme-trigger="top"
            data-theme="dark"
            className="overview-section"
          >
            <div className="padding-global">
              <div className="container-large">
                <div className="padding-vertical padding-160 no-padding-bottom">
                  <div className="overview_component">
                    <div className="overview-menu">
                      <div className="blog-posts-filters-wrapper">
                        <div className="blog-posts-filters-categories">
                          <div>
                            <a
                              fs-toc-element="link"
                              href="#overview-2"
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
                              href="#Hardware"
                              className="blog-posts-filters-category t-paragraph-4-rg text-weight-medium w-inline-block"
                            >
                              <div className="t-paragraph-4-rg text-weight-medium">
                                Hardware
                              </div>
                            </a>
                          </div>
                          <div>
                            <a
                              fs-toc-element="link"
                              href="#Software"
                              className="blog-posts-filters-category t-paragraph-4-rg text-weight-medium w-inline-block"
                            >
                              <div className="t-paragraph-4-rg text-weight-medium">
                                Software
                              </div>
                            </a>
                          </div>
                          <div>
                            <a
                              fs-toc-element="link"
                              href="#AI"
                              className="blog-posts-filters-category t-paragraph-4-rg text-weight-medium w-inline-block"
                            >
                              <div className="t-paragraph-4-rg text-weight-medium">
                                AI
                              </div>
                            </a>
                          </div>
                          <div>
                            <a
                              fs-toc-element="link"
                              href="#Biologist"
                              className="blog-posts-filters-category t-paragraph-4-rg text-weight-medium w-inline-block"
                            >
                              <div className="t-paragraph-4-rg text-weight-medium">
                                Biologist
                              </div>
                            </a>
                          </div>
                          <a
                            href="lets-talk"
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
                    <div className="overview-right-wrapper">
                      <div className="overview-right">
                        <div className="overview-heading">
                          <h3 className="t-heading-3-md">The hardware</h3>
                        </div>
                        <div className="overview-content no-padding">
                          <div className="t-paragraph-2-rg">
                            The core of the Indication Self-Driving Lab
                            platform. The indicationbot and its interchangeable
                            tools put everything biologists need to automate a
                            biology lab in a cube that fits on a standard lab
                            bench.
                          </div>
                        </div>
                        <div
                          id="w-node-_70ab4296-6897-b374-3249-082a4168269a-f7af6792"
                          className="overview-video-content"
                        >
                          <div
                            id="w-node-_70ab4296-6897-b374-3249-082a4168269b-f7af6792"
                            className="overview-video-content-left"
                          >
                            <div className="overview-video-content-left-item">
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
                              <div className="overview-video-content-text">
                                <div className="t-heading-6-rg">Robot</div>
                                <div className="t-paragraph-2-rg">
                                  The robotic arm executes a full range of
                                  biological tasks with speed and accuracy. It
                                  autocalibrates itself and the plasticware of
                                  your lab and interfaces with third-party
                                  devices.
                                </div>
                              </div>
                            </div>
                            <div className="overview-video-content-left-spacer" />
                            <div className="overview-video-content-left-item">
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
                              <div className="overview-video-content-text">
                                <div className="t-heading-6-rg">Tools</div>
                                <div className="t-paragraph-2-rg">
                                  Our industry-first tool-changing system lets
                                  the indicationbot automatically swap tools in
                                  seconds while executing research. No coding,
                                  calibration, or manual setup required.
                                </div>
                              </div>
                            </div>
                            <div className="overview-video-content-left-spacer" />
                            <div className="overview-video-content-left-item">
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
                              <div className="overview-video-content-text">
                                <div className="t-heading-6-rg">
                                  Intermodularity
                                </div>
                                <div className="t-paragraph-2-rg">
                                  Link multiple indicationbots to expand
                                  capacity and throughput. indicationbots
                                  automatically recognize each other, calibrate
                                  their connection, and share materials without
                                  custom integration.
                                  <br />
                                </div>
                              </div>
                            </div>
                            <div className="overview-video-content-left-spacer" />
                            <a
                              href="platform/robot"
                              className="button scroll-to is-transparent is-black w-inline-block"
                            >
                              <p className="is-black">
                                Learn more about the indicationbot
                              </p>
                              <div className="scroll-to-icon w-embed">
                                <svg
                                  width={36}
                                  height={36}
                                  viewBox="0 0 36 36"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <g clipPath="url(#clip0_7284_1403)">
                                    <rect
                                      x="1.57361e-06"
                                      y={36}
                                      width={36}
                                      height={36}
                                      rx={2}
                                      transform="rotate(-90 1.57361e-06 36)"
                                      fill="#0C0C0C"
                                      fillOpacity="0.08"
                                    />
                                    <path
                                      d="M20.621 18.8451L13 18.8451L13 17.1549L20.621 17.1549L18.7217 14.875L20.561 14.875L23 17.7052L23 18.2948L20.561 21.125L18.7217 21.125L20.621 18.8451Z"
                                      fill="#0C0C0C"
                                    />
                                  </g>
                                  <defs>
                                    <clipPath id="clip0_7284_1403">
                                      <rect
                                        x="1.57361e-06"
                                        y={36}
                                        width={36}
                                        height={36}
                                        rx={2}
                                        transform="rotate(-90 1.57361e-06 36)"
                                        fill="white"
                                      />
                                    </clipPath>
                                  </defs>
                                </svg>
                              </div>
                            </a>
                          </div>
                          <div
                            id="w-node-_70ab4296-6897-b374-3249-082a416826bf-f7af6792"
                            className="overview-video-content-right"
                          >
                            <div className="overview-video-wrapper">
                              <img
                                src="/assets/Fleetv2.avif"
                                loading="lazy"
                                alt="Dashboard showing status and controls of four indicationbot units with running, idle, e-stopped, and paused states and various pipette and gripper slots."
                                className="overview-video-src"
                              />
                            </div>
                          </div>
                        </div>
                        <div
                          id="Hardware"
                          className="scroll-anchor w-node-_70ab4296-6897-b374-3249-082a416826c3-f7af6792"
                        />
                        <div className="overview-right-bg" />
                      </div>
                      <div className="overview-right">
                        <div className="overview-heading">
                          <h3 className="t-heading-3-md">The software</h3>
                        </div>
                        <div className="overview-content no-padding">
                          <div className="t-paragraph-2-rg">
                            Indication OS connects every indicationbot, tool,
                            and labware into a single, intelligent SDL
                            environment. Plan, execute, document, and manage
                            your lab automation with ease.
                          </div>
                        </div>
                        <div
                          id="w-node-_7cddca59-bcea-1a59-da68-569b5775fa15-f7af6792"
                          className="overview-video-content"
                        >
                          <div
                            id="w-node-_7cddca59-bcea-1a59-da68-569b5775fa16-f7af6792"
                            className="overview-video-content-left"
                          >
                            <div className="overview-video-content-left-item">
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
                              <div className="overview-video-content-text">
                                <div className="t-heading-6-rg">
                                  Protocol design
                                </div>
                                <div className="t-paragraph-2-rg">
                                  Build protocols with biological parameters
                                  that AI can programmatically access. Add
                                  biology-level steps, drag to reorder, and
                                  Indication OS handles the details.
                                </div>
                              </div>
                            </div>
                            <div className="overview-video-content-left-spacer" />
                            <div className="overview-video-content-left-item">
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
                              <div className="overview-video-content-text">
                                <div className="t-heading-6-rg">
                                  Automatic sample layout
                                </div>
                                <div className="t-paragraph-2-rg">
                                  Indication algorithms automatically determine
                                  where every sample, plate, and reagent
                                  belongs.
                                </div>
                              </div>
                            </div>
                            <div className="overview-video-content-left-spacer" />
                            <div className="overview-video-content-left-item">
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
                              <div className="overview-video-content-text">
                                <div className="t-heading-6-rg">
                                  Custom pipetting &amp; labware
                                </div>
                                <div className="t-paragraph-2-rg">
                                  Precise control over liquid handling and
                                  labware, from aspiration rate to pipette tip
                                  location and plate dimensions.
                                </div>
                              </div>
                            </div>
                            <div className="overview-video-content-left-spacer" />
                            <a
                              href="platform/software"
                              className="button scroll-to is-transparent is-black w-inline-block"
                            >
                              <p className="is-black">
                                Learn more about INDICATION OS
                              </p>
                              <div className="scroll-to-icon w-embed">
                                <svg
                                  width={36}
                                  height={36}
                                  viewBox="0 0 36 36"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <g clipPath="url(#clip0_7284_1403)">
                                    <rect
                                      x="1.57361e-06"
                                      y={36}
                                      width={36}
                                      height={36}
                                      rx={2}
                                      transform="rotate(-90 1.57361e-06 36)"
                                      fill="#0C0C0C"
                                      fillOpacity="0.08"
                                    />
                                    <path
                                      d="M20.621 18.8451L13 18.8451L13 17.1549L20.621 17.1549L18.7217 14.875L20.561 14.875L23 17.7052L23 18.2948L20.561 21.125L18.7217 21.125L20.621 18.8451Z"
                                      fill="#0C0C0C"
                                    />
                                  </g>
                                  <defs>
                                    <clipPath id="clip0_7284_1403">
                                      <rect
                                        x="1.57361e-06"
                                        y={36}
                                        width={36}
                                        height={36}
                                        rx={2}
                                        transform="rotate(-90 1.57361e-06 36)"
                                        fill="white"
                                      />
                                    </clipPath>
                                  </defs>
                                </svg>
                              </div>
                            </a>
                          </div>
                          <div
                            id="w-node-_7cddca59-bcea-1a59-da68-569b5775fa44-f7af6792"
                            className="overview-video-content-right"
                          >
                            <div className="overview-video-wrapper">
                              <img
                                src="/assets/Automatic-layout.avif"
                                loading="lazy"
                                alt="Digital interface showing serial dilution assay optimization with three steps and a Corning Costar 96 well plate visualization using colored dots."
                                className="overview-video-src"
                              />
                            </div>
                          </div>
                        </div>
                        <div
                          id="Software"
                          className="scroll-anchor w-node-_7cddca59-bcea-1a59-da68-569b5775fa48-f7af6792"
                        />
                        <div className="overview-right-bg" />
                      </div>
                      <div className="overview-right">
                        <div className="overview-heading">
                          <h3 className="t-heading-3-md">The AI</h3>
                        </div>
                        <div className="overview-content no-padding">
                          <div className="t-paragraph-2-rg">
                            The Indication platform is flexible, intelligent,
                            and extensible. Its hardware, software, and
                            interfaces are AI-ready and designed to fully
                            support SDL experimentation.
                          </div>
                        </div>
                        <div
                          id="w-node-_37ea4269-f4c1-0e13-67a0-ed8ecf86a22c-f7af6792"
                          className="overview-video-content"
                        >
                          <div
                            id="w-node-_37ea4269-f4c1-0e13-67a0-ed8ecf86a22d-f7af6792"
                            className="overview-video-content-left"
                          >
                            <div className="overview-video-content-left-item">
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
                              <div className="overview-video-content-text">
                                <div className="t-heading-6-rg">
                                  Direct AI connection
                                </div>
                                <div className="t-paragraph-2-rg">
                                  AI discovery models connect directly with
                                  Indication OS to modify biological parameters
                                  programmatically.
                                </div>
                              </div>
                            </div>
                            <div className="overview-video-content-left-spacer" />
                            <div className="overview-video-content-left-item">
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
                              <div className="overview-video-content-text">
                                <div className="t-heading-6-rg">
                                  Modular hardware
                                </div>
                                <div className="t-paragraph-2-rg">
                                  Robots and lab tools can be swapped, utilized,
                                  or recalibrated as needed based on AI-directed
                                  protocol adjustments.
                                </div>
                              </div>
                            </div>
                            <div className="overview-video-content-left-spacer" />
                            <div className="overview-video-content-left-item">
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
                              <div className="overview-video-content-text">
                                <div className="t-heading-6-rg">
                                  APIs and integrations
                                </div>
                                <div className="t-paragraph-2-rg">
                                  Easily integrate with third-party instruments,
                                  giving your AI access to more data.
                                </div>
                              </div>
                            </div>
                          </div>
                          <div
                            id="w-node-_37ea4269-f4c1-0e13-67a0-ed8ecf86a25b-f7af6792"
                            className="overview-video-content-right"
                          >
                            <div className="overview-video-wrapper">
                              <img
                                src="/assets/AI%20Self%20Driving%20Lab.webp"
                                loading="lazy"
                                alt="The Indication platform's hardware, software, and interfaces are AI-ready."
                                className="overview-video-src"
                              />
                            </div>
                          </div>
                        </div>
                        <div
                          id="AI"
                          className="scroll-anchor w-node-_37ea4269-f4c1-0e13-67a0-ed8ecf86a25f-f7af6792"
                        />
                        <div className="overview-right-bg" />
                      </div>
                      <div className="overview-right">
                        <div className="overview-heading">
                          <h3 className="t-heading-3-md">The biologist</h3>
                        </div>
                        <div className="overview-content no-padding">
                          <div className="t-paragraph-2-rg">
                            Indication SDLs put the biologist in charge to
                            ensure experiments are executed with the highest
                            levels of quality, efficiency, and safety.
                          </div>
                        </div>
                        <div
                          id="w-node-_41714e13-1233-5062-f190-9c362a5b02b4-f7af6792"
                          className="overview-video-content"
                        >
                          <div
                            id="w-node-_41714e13-1233-5062-f190-9c362a5b02b5-f7af6792"
                            className="overview-video-content-left"
                          >
                            <div className="overview-video-content-left-item">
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
                              <div className="overview-video-content-text">
                                <div className="t-heading-6-rg">Easy setup</div>
                                <div className="t-paragraph-2-rg">
                                  Design your experiment and set variables to
                                  ensure your Indication SDL has everything
                                  needed for successful experimentation.
                                </div>
                              </div>
                            </div>
                            <div className="overview-video-content-left-spacer" />
                            <div className="overview-video-content-left-item">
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
                              <div className="overview-video-content-text">
                                <div className="t-heading-6-rg">
                                  Data analysis
                                </div>
                                <div className="t-paragraph-2-rg">
                                  Automatically capture rich data during
                                  protocol execution for AI learning, human
                                  oversight, and results analysis.
                                </div>
                              </div>
                            </div>
                            <div className="overview-video-content-left-spacer" />
                            <div className="overview-video-content-left-item">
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
                              <div className="overview-video-content-text">
                                <div className="t-heading-6-rg">
                                  Total control
                                </div>
                                <div className="t-paragraph-2-rg">
                                  The Indication SDL is fully under the control
                                  of the biologist or team running the
                                  experiment.
                                  <br />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div
                            id="w-node-_41714e13-1233-5062-f190-9c362a5b02e3-f7af6792"
                            className="overview-video-content-right"
                          >
                            <div className="overview-video-wrapper">
                              <img
                                src="/assets/biologist.webp"
                                loading="lazy"
                                alt="Biologist loading stacked microplates onto a self-driving lab workstation for automated experimentation"
                                className="overview-video-src"
                              />
                            </div>
                          </div>
                        </div>
                        <div
                          id="Biologist"
                          className="scroll-anchor w-node-_41714e13-1233-5062-f190-9c362a5b02e7-f7af6792"
                        />
                        <div className="overview-right-bg" />
                      </div>
                    </div>
                    <div className="automated-platform-item-border" />
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section data-theme="dark" className="cta-section">
            <div className="padding-global">
              <div className="container-large">
                <div className="padding-vertical padding-160">
                  <div className="cta_component">
                    <div className="cta-heading">
                      <div className="margin-bottom margin-24">
                        <div className="label-group">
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
                              DESIGN
                            </div>
                          </div>
                          <div className="label is-green">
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
                              Execute
                            </div>
                          </div>
                          <div className="label is-magenta">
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
                              scale
                            </div>
                          </div>
                        </div>
                      </div>
                      <h2 className="t-heading-2-md">
                        See how the Self-Driving Lab works
                      </h2>
                    </div>
                    <div
                      id="w-node-_7d89bf0f-fdcc-cb91-db12-2b24a2d5de09-a2d5ddef"
                      className="cta-content"
                    >
                      <div className="t-paragraph-1-rg">
                        Say goodbye to calibration headaches and weeks of
                        coding. Indication is built for biologists, not
                        roboticists.
                      </div>
                      <a
                        href="lets-talk"
                        className="btn-icon-link w-inline-block"
                      >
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
            </div>
            <div className="cta-section-background-wrapper">
              <div className="w-embed w-script">
                <div
                  className="cta-section-background"
                  data-spline-placeholder
                />
                <style
                  dangerouslySetInnerHTML={{
                    __html:
                      "\n.cta-section-background canvas {\n    width: 100% !important;\n    height: 100% !important;\n    object-fit: cover !important;\n}\n",
                  }}
                />
              </div>
            </div>
          </section>
          <section data-theme="light" className="faq-section">
            <div className="faq-section-bg-image-wrapper">
              <img
                src="/assets/7ec768e67a7f35a2e63028a122f3a8b96cb01f2f%20(1).webp"
                loading="lazy"
                alt="Close-up of a black mechanical robotic arm component against a dark background."
                className="faq-section-bg-image"
              />
            </div>
            <div className="padding-global">
              <div className="container-large">
                <div className="padding-vertical padding-100 padding-48-mobine">
                  <div className="faq_component">
                    <div className="faq-heading">
                      <div className="faq-heading-wrapper">
                        <p className="t-heading-3-md">
                          Frequently asked <br />
                          questions
                        </p>
                      </div>
                    </div>
                    <div className="faq-content">
                      <div className="faq-content-heading">
                        <p className="t-paragraph-2-rg opacity-06">
                          Explore how our Self-Driving Lab works, what makes it
                          different, and how it transforms everyday biology
                          workflows.
                        </p>
                        <a
                          href="lets-talk"
                          className="btn-icon-link w-inline-block"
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
                      <div className="w-dyn-list">
                        <div role="list" className="faq6_list w-dyn-items">
                          <div
                            role="listitem"
                            className="faq6_list-grid w-dyn-item"
                          >
                            <div
                              data-hover="false"
                              data-delay={400}
                              data-w-id="1d623f07-b0c7-941a-53ee-cafd85217b3a"
                              className="faq6_accordion w-dropdown"
                            >
                              <div className="faq6_question w-dropdown-toggle">
                                <div className="t-paragraph-2-rg is-question">
                                  What is a Self-Driving Lab for biology?
                                </div>
                                <div
                                  style={{ opacity: 0 }}
                                  className="corners is-number is-faq"
                                >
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
                              <nav
                                style={{ width: "100%", height: 0 }}
                                className="faq6_answer w-dropdown-list"
                              >
                                <div className="margin-bottom margin-small">
                                  <div className="max-width-large">
                                    <p
                                      blocks-slot-item-canonical="EL10"
                                      className="t-paragraph-2-rg opacity-06"
                                    >
                                      A Self-Driving Lab (SDL)—also known as an
                                      autonomous lab—is a fully automated
                                      biology lab that uses AI to conduct
                                      closed-loop, iterative experiments. The AI
                                      is able to adjust the specifics of the
                                      research protocol in order to arrive at a
                                      specified goal or end state.
                                    </p>
                                  </div>
                                </div>
                              </nav>
                            </div>
                          </div>
                          <div
                            role="listitem"
                            className="faq6_list-grid w-dyn-item"
                          >
                            <div
                              data-hover="false"
                              data-delay={400}
                              data-w-id="1d623f07-b0c7-941a-53ee-cafd85217b3a"
                              className="faq6_accordion w-dropdown"
                            >
                              <div className="faq6_question w-dropdown-toggle">
                                <div className="t-paragraph-2-rg is-question">
                                  How is a Self-Driving Lab different from an
                                  automated lab?
                                </div>
                                <div
                                  style={{ opacity: 0 }}
                                  className="corners is-number is-faq"
                                >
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
                              <nav
                                style={{ width: "100%", height: 0 }}
                                className="faq6_answer w-dropdown-list"
                              >
                                <div className="margin-bottom margin-small">
                                  <div className="max-width-large">
                                    <p
                                      blocks-slot-item-canonical="EL10"
                                      className="t-paragraph-2-rg opacity-06"
                                    >
                                      A Self-Driving Lab is different from full
                                      automation because it incorporates AI-led
                                      discovery into the research process. With
                                      the addition of AI, Self-Driving Labs can
                                      lead to an explosion of data production,
                                      discoveries, and biology breakthroughs.
                                    </p>
                                  </div>
                                </div>
                              </nav>
                            </div>
                          </div>
                          <div
                            role="listitem"
                            className="faq6_list-grid w-dyn-item"
                          >
                            <div
                              data-hover="false"
                              data-delay={400}
                              data-w-id="1d623f07-b0c7-941a-53ee-cafd85217b3a"
                              className="faq6_accordion w-dropdown"
                            >
                              <div className="faq6_question w-dropdown-toggle">
                                <div className="t-paragraph-2-rg is-question">
                                  Do Self-Driving Labs for biology require
                                  unique capabilities?
                                </div>
                                <div
                                  style={{ opacity: 0 }}
                                  className="corners is-number is-faq"
                                >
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
                              <nav
                                style={{ width: "100%", height: 0 }}
                                className="faq6_answer w-dropdown-list"
                              >
                                <div className="margin-bottom margin-small">
                                  <div className="max-width-large">
                                    <p
                                      blocks-slot-item-canonical="EL10"
                                      className="t-paragraph-2-rg opacity-06"
                                    >
                                      Self-Driving Labs for biology have unique
                                      requirements based on the materials with
                                      which they experiment. Biology SDLs must
                                      be biologically aware and understand the
                                      properties of the reagents, cells, and
                                      other biological matter used in the
                                      experiment, and be able to adapt to
                                      factors like evaporation and material
                                      suspension over long periods of time.{" "}
                                    </p>
                                  </div>
                                </div>
                              </nav>
                            </div>
                          </div>
                          <div
                            role="listitem"
                            className="faq6_list-grid w-dyn-item"
                          >
                            <div
                              data-hover="false"
                              data-delay={400}
                              data-w-id="1d623f07-b0c7-941a-53ee-cafd85217b3a"
                              className="faq6_accordion w-dropdown"
                            >
                              <div className="faq6_question w-dropdown-toggle">
                                <div className="t-paragraph-2-rg is-question">
                                  What are the different components of a
                                  Self-Driving Lab?
                                </div>
                                <div
                                  style={{ opacity: 0 }}
                                  className="corners is-number is-faq"
                                >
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
                              <nav
                                style={{ width: "100%", height: 0 }}
                                className="faq6_answer w-dropdown-list"
                              >
                                <div className="margin-bottom margin-small">
                                  <div className="max-width-large">
                                    <p
                                      blocks-slot-item-canonical="EL10"
                                      className="t-paragraph-2-rg opacity-06"
                                    >
                                      Self-Driving Labs are composed of the
                                      robotic and lab device hardware that
                                      physically execute the experiment and
                                      collect important data, software that
                                      communicates the research protocol to the
                                      hardware and organizes the data, AI that
                                      helps design the protocol and iterates on
                                      the protocol steps in a closed-loop, and
                                      the human biologist who sets the goals of
                                      the research and provides a final
                                      validation at the end of the experiment.
                                    </p>
                                  </div>
                                </div>
                              </nav>
                            </div>
                          </div>
                          <div
                            role="listitem"
                            className="faq6_list-grid w-dyn-item"
                          >
                            <div
                              data-hover="false"
                              data-delay={400}
                              data-w-id="1d623f07-b0c7-941a-53ee-cafd85217b3a"
                              className="faq6_accordion w-dropdown"
                            >
                              <div className="faq6_question w-dropdown-toggle">
                                <div className="t-paragraph-2-rg is-question">
                                  How does AI work within a Self-Driving Lab
                                  platform?
                                </div>
                                <div
                                  style={{ opacity: 0 }}
                                  className="corners is-number is-faq"
                                >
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
                              <nav
                                style={{ width: "100%", height: 0 }}
                                className="faq6_answer w-dropdown-list"
                              >
                                <div className="margin-bottom margin-small">
                                  <div className="max-width-large">
                                    <p
                                      blocks-slot-item-canonical="EL10"
                                      className="t-paragraph-2-rg opacity-06"
                                    >
                                      AI is the intelligence that creates the
                                      closed-loop discovery engine of the SDL.
                                      AI models for biological discovery are
                                      able to collect and analyze data during
                                      and after research protocol execution.
                                      With this information, the AI can
                                      determine new steps to take during the
                                      experiment or design an entirely new
                                      experiment based on the final results of
                                      the previous one.
                                    </p>
                                  </div>
                                </div>
                              </nav>
                            </div>
                          </div>
                          <div
                            role="listitem"
                            className="faq6_list-grid w-dyn-item"
                          >
                            <div
                              data-hover="false"
                              data-delay={400}
                              data-w-id="1d623f07-b0c7-941a-53ee-cafd85217b3a"
                              className="faq6_accordion w-dropdown"
                            >
                              <div className="faq6_question w-dropdown-toggle">
                                <div className="t-paragraph-2-rg is-question">
                                  What types of lab automation software does an
                                  SDL use?
                                </div>
                                <div
                                  style={{ opacity: 0 }}
                                  className="corners is-number is-faq"
                                >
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
                              <nav
                                style={{ width: "100%", height: 0 }}
                                className="faq6_answer w-dropdown-list"
                              >
                                <div className="margin-bottom margin-small">
                                  <div className="max-width-large">
                                    <p
                                      blocks-slot-item-canonical="EL10"
                                      className="t-paragraph-2-rg opacity-06"
                                    >
                                      The most important types of lab automation
                                      software used in SDLs are research
                                      protocol design and execution software,
                                      robotics control software, LIMS systems,
                                      and AI biology discovery models.
                                    </p>
                                  </div>
                                </div>
                              </nav>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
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
                <a
                  href="../lets-talk"
                  className="btn-icon-link _w-full w-inline-block"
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
      </div>
    </>
  );
}
