# AGENTS.md — Mustafa Başaran Portfolio

## Stack & Architecture
- **Framework:** Vite 8 + React 19 + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`)
- **Smooth Scrolling:** Lenis
- **Icons:** `lucide-react` + inline pixel-block SVG wordmarks & ASCII illustrations
- **Aesthetic Reference:** Warm CRT monochrome terminal editorial (`#16160e` / `#e4e4e4` / `#949495e6` / `#898989`), `Sometype Mono` body & `Pixelify Sans` / `Silkscreen` pixel display headers, CSS-masked ASCII borders, live Canvas Floyd-Steinberg / ASCII portrait, and interactive CLI drawer.

## Verification Gate
Before any commit or deploy:
1. `npx tsc --noEmit`
2. `npm run build`
3. Visual QA on `vite preview` (desktop 1440x900 and mobile 390x844).
