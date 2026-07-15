# Antigravity Design Guidelines for Indication Instruments

This document contains the core design guidelines, aesthetic choices, and animation references used for the Indication Instruments website. Any agent or developer working on adding new sections, pages, or components MUST adhere strictly to these rules to maintain a cohesive, premium, and unified user experience.

## 1. Global Aesthetic & Glassmorphism
The website relies heavily on a sleek, dark/light unified theme with **glassmorphism** as its primary structural accent. 

### Colors & Theming
- **Base Background:** Dark theme default (`var(--background)` mapped to `#0a0a0a`), Light theme default (`#ffffff`).
- **Accent/Text Colors:** 
  - Standard white text: `#ffffff` or `var(--_primitives---opacity--c-white)`
  - Active/Hover states (Cyan/Blue accent): `var(--_primitives---opacity--c-blue-500)` or `#67fcf1`.
- **Glassmorphism Spec:** Whenever creating floating navbars, dropdowns, or overlapping overlay cards, use the exact glass effect:
  ```css
  background-color: #ffffff29; /* Approx rgba(255, 255, 255, 0.16) */
  color: #ffffff;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  backdrop-filter: saturate(180%) blur(1.5rem);
  -webkit-backdrop-filter: saturate(180%) blur(1.5rem);
  ```

## 2. Typography & Text Utilities
The site uses the `Geist` and `Geist_Mono` font families mapped to Next.js variables.
Avoid generic sizes. Use the global Webflow/custom classes for typography:
- **Headings:** `.t-heading-1-lg`, `.t-heading-2-md`, etc.
- **Labels (Overlines/Small caps):** `.t-label-1-rg`, often paired with `.text-weight-semibold`. Use for section kickers. Example:
  ```html
  <div className="t-label-1-rg text-weight-semibold" style={{ textTransform: 'uppercase', fontSize: '11px', letterSpacing: '1px', opacity: 0.7 }}>
    Section Title
  </div>
  ```

## 3. Structural Classes & Layouts
When building sections, avoid hardcoding `margin` and `padding` pixels. Use standard layout classes:
- **Outer Wrapper:** `.padding-global`
- **Container:** `.container-large` (or similar container sizes)
- **Vertical Spacing:** `.margin-vertical`
- **Grid Layouts:** Prefer CSS grid (`display: grid`, `gap: 2rem`) over floating or complex flex alignments for main sections.

## 4. Animations & Interactions (Crucial)
The site uses GSAP (GreenSock) for high-end micro-interactions. Any new text or media section MUST include these specific data attributes to hook into the global `custom-animations.js` script automatically.

### 4.1 Text Reveal (SplitText)
Any important heading or paragraph that enters the viewport should use the text-reveal animation.
- **Attribute:** Add `data-reveal="true"` to any `<h1>`, `<h2>`, `<h3>`, or `<p>`.
- **Optional Accent Color:** By default, text reveals from transparent to white, sweeping with a cyan color. To change the cyan sweep color, add `data-animate-color="#HEXCODE"`.
```html
<h2 data-reveal="true" className="t-heading-2-md">
  This text will elegantly reveal on scroll.
</h2>
```

### 4.2 Interactive Circle Gradient Backgrounds
For dynamic, cursor-following background gradients, apply the `.circle-bg-gradient` class to an absolute positioned `div`. The global script reads cursor positions and updates the `--mx` and `--my` CSS variables to make the gradient follow the user's mouse smoothly.

### 4.3 Scroll-Triggered Video Play/Pause
For performance, videos should only play when in the viewport.
- **Attribute:** Wrap your `<video>` element in a container with `data-video="playpause"`.
```html
<div data-video="playpause">
  <video src="..." muted loop playsInline></video>
</div>
```

### 4.4 Standard Webflow Reveals
Elements like cards or images often use Webflow's native scroll reveals. 
- Use `data-animation="default"` and `data-reveal-group` for grouped staggering.

## 5. Dropdown & Navigation Rules
If creating new dropdowns or menus in the future:
1. **No double backgrounds:** Set individual link items to have standard paddings (`0.5rem 1rem`) without inline backgrounds if they are inside a glassmorphism wrapper, unless the pill-style is desired.
2. **Behavior:** Use `data-hover="false"` on the `.w-dropdown` wrapper if it should strictly be a click-to-open menu, ensuring better accessibility and preventing accidental hover un-collapses.
3. **Dropdown Sizing:** If a dropdown needs multiple columns (Mega Menu), use `width: 'max-content'` with a reasonable `minWidth` (e.g., `900px`) on the `.w-dropdown-list` so it can cleanly wrap the grid contents without clipping or text wrapping.

## 6. Images & Assets
- Prefer Next.js `<Image>` component for optimization or native `<img>` with lazy loading for below-the-fold content. 
- Avoid generic placeholders. Use real (or generated) assets fitting the industrial / lab automation theme.
