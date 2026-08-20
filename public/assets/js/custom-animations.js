


setTimeout(() => {
  const gradients = document.querySelectorAll(".circle-bg-gradient");
  if (!gradients.length) {
    console.warn("Brak elementów .circle-bg-gradient");
    return;
  }

  let mouse = { x: 0, y: 0 };

  // Globalny ruch kursora
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  // Główna pętla GSAP
  gsap.ticker.add(() => {
    gradients.forEach((gradient) => {
      const rect = gradient.getBoundingClientRect();

      // Pozycja kursora względem danego elementu
      const relX = mouse.x - rect.left;
      const relY = mouse.y - rect.top;

      // Smooth follow (interpolacja)
      const currentX = parseFloat(gradient.dataset.x || relX);
      const currentY = parseFloat(gradient.dataset.y || relY);

      const newX = currentX + (relX - currentX) * 0.08;
      const newY = currentY + (relY - currentY) * 0.08;

      gradient.dataset.x = newX;
      gradient.dataset.y = newY;

      // Aktualizacja zmiennych CSS maski
      gsap.set(gradient, {
        css: {
          "--mx": `${newX}px`,
          "--my": `${newY}px`,
        },
      });
    });
  });
});



setTimeout(() => {
  const slider = document.querySelector(".case-studies-slider .swiper-wrapper");
  const slides = Array.from(document.querySelectorAll(".case-studies-slider .swiper-slide"));
  if (!slider || !slides.length) return;

  const dedupeMarketSlides = () => {
    const seen = new Set();
    Array.from(slider.querySelectorAll(".swiper-slide")).forEach((slide) => {
      const title = slide.querySelector(".markets-slide-title")?.textContent.trim();
      if (!title || seen.has(title) || slide.classList.contains("swiper-slide-duplicate")) {
        slide.remove();
      } else {
        seen.add(title);
      }
    });
  };

  const isMobile = window.innerWidth <= 991;
  if (isMobile) {
    dedupeMarketSlides();
    return;
  }

  // Duplicate slides 3 times (to extend infinite loop)
  for (let i = 0; i < 3; i++) {
    slides.forEach(slide => {
      const clone = slide.cloneNode(true);
      slider.appendChild(clone);
    });
  }

  // Init Swiper
  const caseStudiesSwiper = new Swiper(".case-studies-slider", {
    slidesPerView: 1.5,
    centeredSlides: true,
    centeredSlidesBounds: true,
    spaceBetween: 48,
    loop: true,
    speed: 600,
    grabCursor: true,
    mousewheel: { forceToAxis: true },
    watchSlidesProgress: true,

    pagination: {
      el: ".case-studies-pagination",
      clickable: true,
    },

    navigation: {
      nextEl: ".is-next-button",
      prevEl: ".is-prev-button",
    },

    breakpoints: {
      // mobile
      320: {
        slidesPerView: 1,
        spaceBetween: 24,
        allowTouchMove: true,   // swipe OK
      },
      // tablet
      768: {
        slidesPerView: 1,
        spaceBetween: 32,
        allowTouchMove: true,   // swipe OK
      },
      // desktop ≥ 1024
      1024: {
        slidesPerView: 1.5,
        spaceBetween: 120,
        allowTouchMove: true,  // ⛔ brak dragowania, tylko strzałki
      },
      1921: {
        slidesPerView: 2.2,
        spaceBetween: 120,
        allowTouchMove: true,  // ⛔ brak dragowania
      },
    },

    on: {
      init() {
        positionArrows();
        updateMarketsLabel(this);
      },
      slideChange() {
        updateMarketsLabel(this);
      },
      slideChangeTransitionEnd: positionArrows,
      transitionEnd: positionArrows,
      resize: positionArrows,
    }
  });

  function updateMarketsLabel(swiper) {
    const label = document.getElementById("markets-current-label");
    if (!label || !swiper) return;
    const active = swiper.slides[swiper.activeIndex];
    const title = active && active.querySelector(".markets-slide-title");
    if (title) label.textContent = title.textContent.trim();
  }

  // ---------- ARROW POSITIONING (2.5rem OUTSIDE the slide, only > 991px) ----------
  function positionArrows() {
    const prevButton = document.querySelector('.case-studies-slider-navigation .is-prev-button');
    const nextButton = document.querySelector('.case-studies-slider-navigation .is-next-button');

    // If mobile/tablet (<= 991px) → reset and exit
    if (window.innerWidth <= 991) {
      [prevButton, nextButton].forEach((btn) => {
        if (!btn) return;
        btn.style.left = "";
        btn.style.right = "";
        btn.style.position = "static";
        btn.style.transform = "";
      });
      return;
    }

    const activeSlide = document.querySelector('.case-studies-slider .swiper-slide-active');
    const wrapper = document.querySelector('.case-studies-slider-wrapper');

    if (!activeSlide || !wrapper) return;

    const slideRect = activeSlide.getBoundingClientRect();
    const wrapperRect = wrapper.getBoundingClientRect();

    const leftEdge = slideRect.left - wrapperRect.left;
    const rightEdge = slideRect.right - wrapperRect.left;

    // convert 2.5rem → px
    const offset = 2.5 * parseFloat(getComputedStyle(document.documentElement).fontSize);

    prevButton.style.position = "absolute";
    nextButton.style.position = "absolute";

    // LEFT ARROW — 2.5rem OUTSIDE
    prevButton.style.left = `${leftEdge - offset - prevButton.offsetWidth}px`;

    // RIGHT ARROW — 2.5rem OUTSIDE
    nextButton.style.left = `${rightEdge + offset}px`;

    prevButton.style.pointerEvents = "auto";
    nextButton.style.pointerEvents = "auto";
  }

  // fire once after initialization (fix for async layout shifts)
  setTimeout(positionArrows, 250);
});



setTimeout(() => {
  const splineEl = document.querySelector('[data-spline-placeholder]');
  if (!splineEl) return;

  const io = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        // dynamic import runtime
        import('https://unpkg.com/@splinetool/runtime@latest').then(
          ({ Application }) => {
            const canvas = document.createElement('canvas');
            canvas.style.width = '100%';
            canvas.style.height = '100%';
            splineEl.appendChild(canvas);

            const app = new Application(canvas);
            app.load(
              'https://prod.spline.design/Lg92Ssn58VrpZ5ew/scene.splinecode'
            );
          }
        );

        io.disconnect();
      });
    },
    { rootMargin: '300px' }
  );

  io.observe(splineEl);
});



const portalId = "49225833";
const formId = "21125c05-8824-4bb9-9eb5-4d023c22269e";

setTimeout(function () {
  console.log("DOM loaded, looking for form...");
  
  const form = document.getElementById("email-form");
  console.log("Form found:", form); // Check if form exists
  
  if (!form) {
    console.error("Form with id='email-form' not found!");
    return;
  }
  
  const success = document.querySelector(".w-form-done");
  const fail = document.querySelector(".w-form-fail");
  console.log("Success element:", success);
  console.log("Fail element:", fail);
  
  if (success) success.style.display = "none";
  if (fail) fail.style.display = "none";
  
  form.addEventListener("submit", async function (e) {
    console.log("Form submitted!"); // Confirm submission triggered
    e.preventDefault();
    
    if (success) success.style.display = "none";
    if (fail) fail.style.display = "none";
    
    const emailInput = document.getElementById("email");
    console.log("Email input:", emailInput);
    
    const email = emailInput?.value || "";
    console.log("Email value:", email);
    
    const payload = {
      fields: [{ name: "email", value: email }],
      context: {
        pageUri: window.location.href,
        pageName: document.title
      }
    };
    
    console.log("Payload:", payload);
    console.log("Submitting to HubSpot...");
    
    try {
      const response = await fetch(
        `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }
      );
      
      console.log("Response status:", response.status);
      console.log("Response:", await response.clone().json()); // Clone to read body
      
      if (response.ok) {
        console.log("Success!");
        if (success) success.style.display = "block";
        form.reset();
      } else {
        console.log("API returned error");
        if (fail) fail.style.display = "block";
      }
    } catch (err) {
      console.error("Fetch error:", err);
      if (fail) fail.style.display = "block";
    }
  });
  
  console.log("Event listener attached");
});


















gsap.registerPlugin(ScrollTrigger,SplitText);





setTimeout(function() {function loadtrilobio(e){let t=document.createElement("script");t.setAttribute("src",e),t.setAttribute("type","module"),document.body.appendChild(t),t.addEventListener("load",()=>{console.log("Slater loaded trilobio.js: https://slater.app/17512.js 🤙")}),t.addEventListener("error",e=>{console.log("Error loading file",e)})}let src=window.location.host.includes("webflow.io")?"https://slater.app/17512.js":"https://slater.app/17512.js";loadtrilobio(src);})




//TEXT REVEAL

setTimeout(() => {
  gsap.registerPlugin(SplitText);

  let mm = gsap.matchMedia();

  mm.add("(min-width: 991px)", () => {
    const revealElements = document.querySelectorAll(
      "[data-reveal=true]:is(h1, h2, h3, h4, h5, h6, p), [data-reveal=true] :is(h1, h2, h3, h4, h5, h6, p)"
    );

    revealElements.forEach((element) => {
      // Capture the original color before splitting
      const originalColor = window.getComputedStyle(element).color;

      const animateColor =
        element.getAttribute("data-animate-color") || "#C6203F";

      // Store it in a data attribute
      element.setAttribute("data-color-start", originalColor);

      const startOpacity = originalColor === "rgb(12, 12, 12)" ? 0.2 : 0;

      const textSplit = SplitText.create(element, {
        type: "words,chars",
      });

      gsap.set(element, {
        visibility: "visible",
      });

      const colorTl = gsap.timeline({
        // paused: true,
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          //   markers: true,
        },
      });

      colorTl.fromTo(
        textSplit.chars,
        {
          visibility: "visible",
          opacity: startOpacity,
          color: element.getAttribute("data-color-start"),
        },
        {
          keyframes: [
            {
              delay: 0.2, //Delay in seconds from bottom of the page to when it starts to animate
              opacity: 1,
              color: animateColor,
              duration: 0.03, //This is the duration per character of how fast the character will fade into blue
            },
            {
              color: element.getAttribute("data-color-start"),
              duration: 0.5, //This is the duration per character of how fast the character will change from blue to the original color
            },
          ],
          stagger: { each: 0.01 },
        }
      );
    });
  });
});



setTimeout(() => {

    // =====================================================
    // Helpers
    // =====================================================
    const isDesktop = () =>
    window.matchMedia("(min-width: 992px)").matches;

    // =====================================================
    // Set current year (safe)
    // =====================================================
    const yearEl = document.querySelector(".copyright-year");
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }

    // =====================================================
    // Video play / pause on scroll
    // =====================================================
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      const videos = gsap.utils.toArray('[data-video="playpause"]');

      videos.forEach((el) => {
        const video = el.querySelector("video");
        if (!video) return;

        ScrollTrigger.create({
          trigger: el,
          start: "0% 100%",
          end: "100% 0%",
          onEnter: () => video.play(),
          onEnterBack: () => video.play(),
          onLeave: () => video.pause(),
          onLeaveBack: () => video.pause(),
        });
      });
    }

// =====================================================
    // Lenis (desktop only)
    // =====================================================
    if (!isDesktop()) {
      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.normalizeScroll(false);
        ScrollTrigger.refresh();
      }
      console.log("Lenis disabled on mobile");
    } else if (typeof Lenis !== "undefined") {
      const lenis = new Lenis({
        duration: 1.2,
        smoothWheel: true,
        smoothTouch: false,
      });
      if (typeof ScrollTrigger !== "undefined") {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((time) => {
          lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
      }
      window.lenis = lenis;
    }
    // =====================================================
    // Theme switching (desktop only)
    // =====================================================
    if (!isDesktop()) return;

    const sections = document.querySelectorAll("[data-theme]");
    const body = document.body;

    if (!sections.length) return;

    // Initial theme
    function setInitialTheme() {
      let activeTheme = null;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          activeTheme = section.getAttribute("data-theme");
        }
      });

      if (activeTheme) {
        body.classList.remove("theme--dark", "theme--light");
        body.classList.add(`theme--${activeTheme}`);
      }
    }

    setInitialTheme();

    // Theme on scroll
    sections.forEach((section) => {
      const trigger =
            section.getAttribute("data-theme-trigger") || "top";

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRect.height > 0) {
              const theme = section.getAttribute("data-theme");
              body.classList.remove("theme--dark", "theme--light");
              body.classList.add(`theme--${theme}`);
            }
          });
        },
        {
          threshold: 0,
          rootMargin:
          trigger === "bottom"
          ? "-100% 0px 0px 0px"
          : "0px 0px -99% 0px",
        }
      );

      observer.observe(section);
    });

  });



setTimeout(() => {
  ScrollTrigger.create({
    animation: scrollTl,
    trigger: ".automated-platform-section",
    start: "top center",
    end: "bottom center",
    invalidateOnRefresh: true,
    pin: true,
    pinspacing: false,
    scrub: true,
    markers: true,
  });
});



setTimeout(() => {
  //START Problem Video Width Change
  gsap.matchMedia().add("(min-width: 991px)", () => {
    let problemTL = gsap.timeline({
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".the-problem_component",
        id: "problem-width",
        start: "top 80%",
        end: "center center",
        invalidateOnRefresh: true,
        scrub: 2,
        // markers: true,
      },
    });

    problemTL
      .from(".the-problem-video-wrapper", { width: "calc(90vw - 0px)" })
      .from(".the-problem-grid-left", { translateX: "-50%" }, 0)
      .from(".the-problem-grid-right", { translateX: "50%" }, 0);
  });
  //END Problem Video Width Change
});

//HERO ANIMATION
setTimeout(() => {
  const hasPlayedAnimation = sessionStorage.getItem("heroAnimationPlayed");

  // Detect iPad / touch device, only on 768px+ breakpoints
  const isIPad =
    window.innerWidth >= 768 &&
    (/iPad/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) ||
      ("ontouchstart" in window && navigator.maxTouchPoints > 1));

  const staggerValue = isIPad ? 0.5 : 1;

  const trigger = document.querySelector(".home-hero_bottom");
  const triggerTop = trigger.getBoundingClientRect().top + window.scrollY;
  const isAtTop = window.scrollY < triggerTop;

  gsap.registerPlugin(SplitText);
  const split = SplitText.create(".home-hero_bottom .hero-text_text", {
    type: "lines",
  });
  split.lines.forEach((line) => {
    const wrapper = document.createElement("div");
    wrapper.className = "heading-wrap";
    line.parentNode.insertBefore(wrapper, line);
    wrapper.appendChild(line);
  });

  function disableScroll() {
    if (!isIPad) {
      document.documentElement.classList.add("no-scroll");
      if (window.lenis) window.lenis.stop();
    }
  }

  function enableScroll() {
    if (!isIPad) {
      document.documentElement.classList.remove("no-scroll");
      if (window.lenis) window.lenis.start();
    }
  }

  if (isAtTop && !hasPlayedAnimation) {
    let heroTL = gsap.timeline({
      onStart: disableScroll,
      onComplete: () => {
        enableScroll();
        sessionStorage.setItem("heroAnimationPlayed", "true");
      },
      scrollTrigger: {
        trigger: ".home-hero_bottom",
        start: "top 1%",
      },
    });

    heroTL
      .to(".heading-wrap", {
        height: "auto",
        ease: "expo.inOut",
        duration: 1,
        stagger: { each: staggerValue },
      })
      .from(
        split.lines,
        {
          translateY: "100%",
          ease: "expo.out",
          duration: 1.25,
          delay: 0.05,
          stagger: { each: staggerValue },
        },
        0
      );
  } else {
    gsap.set(".heading-wrap", { height: "auto" });
    gsap.set(split.lines, { translateY: "0%" });
  }
});



setTimeout(() => {
  gsap.from(".solution_video-overlay", {
    opacity: 0,
    scrollTrigger: {
      trigger: ".solution-section",
      start: "top center",
      end: "top top",
      scrub: 0.8,
    },
  });

  gsap.to(".home-hero_buttons", {
    opacity: 0,
    display: "none",
    scrollTrigger: {
      trigger: ".solution-section",
      start: "top 90%",
      end: "top 70%",
      scrub: true,
      id: "remove-buttons",
      // markers: true,
    },
  });

  let solutionTL = gsap.timeline({
    scrollTrigger: {
      trigger: ".solution_trigger",
      start: "top top",
      end: "bottom bottom",
      invalidateOnRefresh: true,
      scrub: 0.8,
      //   markers: true,
      id: "solution",
    },
  });

  solutionTL
    .to(".solution_video-scale-wrapper", {
      width: "0px",
      height: "0px",
      zIndex: 0,
    })
    .from(".solution_video-text", { opacity: 0 }, 0)
    .to(".solution_video-overlay", { opacity: 0, overwrite: "auto" }, 0);

  gsap.to(".solution_video-text p", {
    opacity: 0,
    scrollTrigger: {
      trigger: ".solution_trigger",
      start: "center top",
      end: "bottom center",
      overwrite: true,
      scrub: 2,
    },
  });
});



  setTimeout(() => {
  
let buttonTL = gsap.timeline({scrollTrigger: {
trigger: ".home-hero_bottom",
start: "bottom 140%",
end: "bottom bottom",
scrub: 3,
},});

buttonTL.to(".home-hero_sticky-button .button:nth-child(1)", {
opacity: 0,
display: "none",
})
.fromTo(".home-hero_sticky-button .button:nth-child(2)", {
opacity: 0,
display: "none",
}, {
opacity: 1,
display: "flex",
});

});



  setTimeout(() => {

    // 🔥 Twoja animacja shrink (przykład)
    const shrinkAnimation = gsap.timeline({ paused: true })
    .to(".home-hero_video-bg", {
      clipPath: "inset(10px round 12px)",
      duration: 0.6,
      ease: "cubic-bezier(0.42, 0, 0.2, 1)",
    });

    let hasScrolled = false;

    ScrollTrigger.create({
      start: "top top",
      end: 99999,
      onUpdate: (self) => {
        if (self.scroll() > 10 && !hasScrolled) {
          shrinkAnimation.play();
          hasScrolled = true;
        } else if (self.scroll() <= 10 && hasScrolled) {
          shrinkAnimation.reverse();
          hasScrolled = false;
        }
      },
    });
        });



  function initContentRevealScroll(){
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {

      document.querySelectorAll('[data-reveal-group]').forEach(groupEl => {
        // Config from attributes or defaults (group-level)
        const groupStaggerSec = (parseFloat(groupEl.getAttribute('data-stagger')) || 100) / 1000; // ms → sec
        const groupDistance = groupEl.getAttribute('data-distance') || '2em';
        const triggerStart = groupEl.getAttribute('data-start') || 'top 80%';

        const animDuration = 0.8;
        const animEase = "power4.inOut";

        // Reduced motion: show immediately
        if (prefersReduced) {
          gsap.set(groupEl, { clearProps: 'all', y: 0, autoAlpha: 1 });
          return;
        }

        // If no direct children, animate the group element itself
        const directChildren = Array.from(groupEl.children).filter(el => el.nodeType === 1);
        if (!directChildren.length) {
          gsap.set(groupEl, { y: groupDistance, autoAlpha: 0 });
          ScrollTrigger.create({
            trigger: groupEl,
            start: triggerStart,
            once: true,
            onEnter: () => gsap.to(groupEl, { 
              y: 0, 
              autoAlpha: 1, 
              duration: animDuration, 
              ease: animEase,
              onComplete: () => gsap.set(groupEl, { clearProps: 'all' })
            })
          });
          return;
        }

        // Build animation slots: item or nested (deep layers allowed)
        const slots = [];
        directChildren.forEach(child => {
          const nestedGroup = child.matches('[data-reveal-group-nested]')
          ? child
          : child.querySelector(':scope [data-reveal-group-nested]');

          if (nestedGroup) {
            const includeParent = child.getAttribute('data-ignore') === 'false' || nestedGroup.getAttribute('data-ignore') === 'false';
            slots.push({ type: 'nested', parentEl: child, nestedEl: nestedGroup, includeParent });
          } else {
            slots.push({ type: 'item', el: child });
          }
        });

        // Initial hidden state
        slots.forEach(slot => {
          if (slot.type === 'item') {
            // If the element itself is a nested group, force group distance (prevents it from using its own data-distance)
            const isNestedSelf = slot.el.matches('[data-reveal-group-nested]');
            const d = isNestedSelf ? groupDistance : (slot.el.getAttribute('data-distance') || groupDistance);
            gsap.set(slot.el, { y: d, autoAlpha: 0 });
          } else {
            // Parent follows the group's distance when included, regardless of nested's data-distance
            if (slot.includeParent) gsap.set(slot.parentEl, { y: groupDistance, autoAlpha: 0 });
            // Children use nested group's own distance (fallback to group distance)
            const nestedD = slot.nestedEl.getAttribute('data-distance') || groupDistance;
            Array.from(slot.nestedEl.children).forEach(target => gsap.set(target, { y: nestedD, autoAlpha: 0 }));
          }
        });

        // Extra safety: if a nested parent is included, re-assert its distance to the group's value
        slots.forEach(slot => {
          if (slot.type === 'nested' && slot.includeParent) {
            gsap.set(slot.parentEl, { y: groupDistance }); 
          }
        });

        // Reveal sequence
        ScrollTrigger.create({
          trigger: groupEl,
          start: triggerStart,
          once: true,
          onEnter: () => {
            const tl = gsap.timeline();

            slots.forEach((slot, slotIndex) => {
              const slotTime = slotIndex * groupStaggerSec;

              if (slot.type === 'item') {
                tl.to(slot.el, { 
                  y: 0, 
                  autoAlpha: 1, 
                  duration: animDuration, 
                  ease: animEase,
                  onComplete: () => gsap.set(slot.el, { clearProps: 'all' })
                }, slotTime);
              } else {
                // Optionally include the parent at the same slot time (parent uses group distance)
                if (slot.includeParent) {
                  tl.to(slot.parentEl, {
                    y: 0,
                    autoAlpha: 1,
                    duration: animDuration,
                    ease: animEase,
                    onComplete: () => gsap.set(slot.parentEl, { clearProps: 'all' })
                  }, slotTime);
                }
                // Nested children use nested stagger (ms → sec); fallback to group stagger
                const nestedMs = parseFloat(slot.nestedEl.getAttribute('data-stagger'));
                const nestedStaggerSec = isNaN(nestedMs) ? groupStaggerSec : nestedMs / 1000;
                Array.from(slot.nestedEl.children).forEach((nestedChild, nestedIndex) => {
                  tl.to(nestedChild, { 
                    y: 0, 
                    autoAlpha: 1, 
                    duration: animDuration, 
                    ease: animEase,
                    onComplete: () => gsap.set(nestedChild, { clearProps: 'all' })
                  }, slotTime + nestedIndex * nestedStaggerSec);
                });
              }
            });
          }
        });
      });

    });

    return () => ctx.revert();
  }

  // Initialize Elements Reveal on Scroll
  setTimeout(() => {
    initContentRevealScroll();
  })



  setTimeout(() => {
    const videos = document.querySelectorAll(
      '.w-background-video video'
    );

    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const video = entry.target;
            video.play().catch(() => {});
            io.unobserve(video);
          }
        });
      },
      { rootMargin: '200px' }
    );

    videos.forEach(video => {
      if (!video.closest('.main-hero-bg-wrapper')) {
        video.pause();
        io.observe(video);
      }
    });
  });

  setTimeout(() => {
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh(true);
    }
  }, 600);

  window.addEventListener('load', () => {
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh(true);
    }
  });

  document.querySelectorAll('.solution_video video').forEach(video => {
    video.addEventListener('loadedmetadata', () => {
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh(true);
      }
    }, { once: true });
  });
