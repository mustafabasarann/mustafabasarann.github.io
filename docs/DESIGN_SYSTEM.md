# Design System — ASCII/CRT Portfolio

## Color Tokens
| Token | Classic (Default) | Amber Phosphor | Green Phosphor |
| :--- | :--- | :--- | :--- |
| `--bg` | `#16160e` | `#141008` | `#0b140d` |
| `--fg` | `#e4e4e4` | `#ffb84d` | `#a8ff9e` |
| `--glow` | `rgba(228, 228, 228, 0.14)` | `rgba(255, 184, 77, 0.16)` | `rgba(168, 255, 158, 0.15)` |
| `--grey` | `rgba(148, 148, 149, 0.90)` | `rgba(217, 138, 43, 0.85)` | `rgba(76, 185, 99, 0.85)` |
| `--pill-hover` | `#898989` | `#b87624` | `#3d8f4f` |

## Typography
- **Body / UI Monospace:** `Sometype Mono`, `ui-monospace`, `Consolas`, monospace
- **Pixel Display:** `Pixelify Sans`, `Silkscreen`, monospace

## Structural Signatures
- Wireframe project spines (`2px solid var(--fg)`) with vertical `writing-mode: vertical-rl` labels
- CSS-masked tiled ASCII borders (`|` sides + `====` top/bottom) with `[↗]` corner cutouts
- Halftone dot-matrix section backdrops + exclusion-blended live dither/ASCII portrait
- Overlapping pixel-pill footer actions (`3px solid var(--fg)`, `border-radius: 1.5rem`)
