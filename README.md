# Mustafa Başaran — ASCII/CRT Engineering Portfolio

Personal portfolio website built with **Vite 8**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Lenis**, styled in a warm CRT monochrome terminal editorial aesthetic (`#16160e` / `#e4e4e4`).

**Live Site:** https://mustafabasarann.github.io/

## Interactive Features
- **Wireframe Project Spines:** 6 vertical project spines in the Hero with tilt animations, live telemetry readout, and one-click Project Dossier inspection.
- **Live Canvas Dithered / ASCII Portrait:** Real-time HTML5 Canvas portrait renderer supporting **Floyd-Steinberg Dither**, **ASCII Matrix**, and **Halftone** modes with cursor-proximity field perturbation.
- **Project Dossier Modal & Animated Schematics:** Split-column deep dives with custom real-time ASCII schematic animations for every flagship project.
- **Interactive CRT Terminal (`[>_ CLI]` or `` ` `` / `Ctrl+K`):** Working shell supporting `neofetch`, `ls`, `projects`, `open <slug>`, `experience`, `skills`, `cat cv`, `lang <en|tr>`, `theme <classic|amber|green>`, and `crt <on|off>`.
- **Bilingual EN / TR & CRT Phosphor Themes:** Live switching between English and Turkish plus Classic, Amber, and Green CRT modes.

## Development & Verification
```bash
npm install
npm run dev
npx tsc --noEmit
npm run build
```
