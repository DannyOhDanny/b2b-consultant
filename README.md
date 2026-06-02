# B2B Marketing Consultant — Website Design Prototype

Premium, Tilda-ready multi-page layout for a personal B2B marketing consultant and strategic advisor.

## Quick start

```bash
cd design/b2b-consultant
open index.html
# or: python3 -m http.server 8080
```

## Site structure

| URL | Purpose |
|-----|---------|
| `/` (`index.html`) | **Market portal** — company overview, practice areas, contacts, links to localized sites |
| `/en/` | International site (English) |
| `/ru/` | Russian-market site (Russian content) |

## Deliverables

- **Market portal** + **7 pages** per locale + thank-you (HTML/CSS)
- **Figma build guide:** `DESIGN_SPEC.md` (grid, tokens, components, Tilda block mapping)
- **Industry labels:** low-opacity uppercase badges overlaid on industry photos (homepage)
- **Section photos:** Pexels-licensed JPGs in `assets/images/` (see `assets/IMAGES_LICENSE.md`)
- **Hero SVG:** abstract analytics visualization (no stock illustrations)

## Design references

McKinsey / Wood Mackenzie–inspired: large type, editorial layout, analytical visuals, executive trust aesthetic.

## Figma

Native `.fig` files cannot be generated here. Use `DESIGN_SPEC.md` to build in Figma, or import HTML via plugins (html.to.design). The HTML prototype is the pixel reference.

## Tilda

Every section maps to Zero Block or standard Tilda blocks — see `DESIGN_SPEC.md` section "Page-by-page section map".
