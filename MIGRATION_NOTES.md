# Migration & Future Upgrade Notes

This document provides instructions for future updates, library package bumps, or directory structure moves.

## 1. Upgrading Next.js
This template is built on **Next.js 16.2.6** and React 19. If you bump to a future version:
* Verify custom API OG parameters inside `app/api/og/route.tsx` conform to the updated Next.js `ImageResponse` boundaries.
* Ensure font variables inside `app/layout.tsx` maintain the correct CSS property mappings.

## 2. Tailwind CSS v4 to Future Revisions
Tailwind CSS v4 deprecates `tailwind.config.js`. If you add future configuration:
* Keep variables inside the `@theme` directive in `app/globals.css`.
* Do not attempt to add utility content parameters unless you migrate back to PostCSS configs.

## 3. Image Sourcing & Asset Moving
* All images are stored under `public/images/`.
* If you migrate to a cloud asset host (e.g. Cloudinary, Vercel Blob):
  * Update URLs inside `lib/content.ts` to reference the remote paths.
  * Add the remote host to the `images.remotePatterns` array inside `next.config.ts`.
