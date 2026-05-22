# Meridian Build Landing Page Template

A bold, industrial home-builder and construction landing page template designed for the **Palm Street Web** gallery.

## Features
* **Bold, Industrial Aesthetic**: Built around a primary cobalt-blue, near-black, and cream palette. Uses uppercase tight display headings (Archivo) and monospace body/labels (Space Mono) for a blueprint look.
* **Modern Stack**: Next.js 16.2 (App Router), Tailwind CSS v4, TypeScript, and dynamic OpenGraph image routes.
* **Component Carousels**: Custom interactive sliders for Projects, Testimonials, and Hero images featuring mouse-dragging and touch-swipe gestures.
* **Flawless Mobile Drawer**: Solid menu panel, body scroll locking, Escape key binding, and full focus-trapping compliance.
* **SEO Playbook**: Standard semantic landmarks, schema JSON-LD indexing, metadata, sitemaps, and robots.txt.

## Getting Started

### 1. Configure Environment
Create a `.env.local` file in the root directory and add your Pexels API Key:
```bash
PEXELS_API_KEY=your_key_here
```

### 2. Fetch Jobsite Images
Run the Pexels fetcher script to retrieve high-resolution project photography:
```bash
npm run fetch-images
```
*(This is mapped to download Hero slides, Project cards, CTA banner, Story graphics, and Crew portraits).*

### 3. Start Development Server
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Rebranding Instruction
To customize the template for a different client:
1. Open `lib/content.ts`.
2. Update the brand object, tags, services text, project listings, crew portraits, and address details.
3. Replace images inside the `public/images/` folders, or update the image key strings in `lib/content.ts` to reference the new paths.
4. Run `npm run build` to compile the updated content.
