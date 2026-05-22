# Architectural & Design Decisions

This document outlines key technical and styling choices made during the development of the **Meridian Build** landing page template.

## 1. Tech Stack Selection
* **Next.js 16.2 (App Router)**: Leverages React Server Components for near-instant loading times and efficient SEO structures.
* **Tailwind CSS v4**: Employs the new CSS-first styling system. Content detection is handled automatically, eliminating the need for `tailwind.config.js`. Variables are defined directly in `app/globals.css`.
* **TypeScript**: Enforces strong typing for copy content and interactive component parameters.

## 2. Design System & Typography
* **Color Palette**: Cobalt blue (`--color-blue: #2B47B0`) serves as the core accent and primary background. Near-black (`--color-ink: #1A1A1A`) anchors dark sections. Cream/warm-white (`--color-cream: #EFEBE2`) provides light sections.
* **Typography**:
  * Display headlines utilize **Archivo** (heavy weight 800/900, uppercase, leading ~0.9) to establish a bold, industrial builder feel.
  * Body copy, labels, indicators, and buttons utilize **Space Mono** (monospace font, tracking/letter-spacing, lowercase/uppercase mix) to simulate blueprint specs.

## 3. Interaction & Carousels
* **State Management**: Testimonials, Projects, and Hero carousels cycle client-side via simple `useState` indexes.
* **Touch Swipe Controls**: Custom touch-swipe handlers are built into each carousel (`onTouchStart`, `onTouchMove`, `onTouchEnd`) to enable fluid mobile browsing.
* **Scroll-Lock Drawer**: Mobile navigation locks body scrolling (`overflow: hidden`) to prevent page bleed-through. Focus trapping ensures keyboard navigability when open.
* **Animations**: Hover effects (button inversion, image zooms, rotating icons) are disabled for users with `prefers-reduced-motion: reduce` styling.

## 4. Search Engine Optimization (SEO)
* **JSON-LD Schema**: Embeds structured entities representing the `GeneralContractor`, `Organization`, and `WebSite` to increase search appearance rich snippets.
* **Dynamic OG Routes**: `/api/og` uses Next.js `ImageResponse` to programmatically render high-resolution social sharing cards styled with the brand palette.
