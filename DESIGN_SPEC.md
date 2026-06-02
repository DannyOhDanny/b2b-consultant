# B2B Consultant Website — Figma & Tilda Design Specification

Premium multi-page layout for a personal B2B marketing consultant. This document accompanies the HTML prototype in this folder and serves as the **Figma build guide** and **Tilda implementation map**.

## Preview the prototype

Open `index.html` in a browser (local file or static server). All pages are linked via navigation.

| Page | File | Tilda page name |
|------|------|-----------------|
| Home | `index.html` | Home |
| About | `about.html` | About |
| Services | `services.html` | Services |
| Case Studies | `case-studies.html` | Case Studies |
| Case Detail | `case-study-detail.html` | Case template |
| Blog | `blog.html` | Insights |
| Contact | `contact.html` | Contact |
| Thank You | `thank-you.html` | TY page (no header in menu) |

---

## Figma file structure (recommended)

Create a Figma file with these pages and frames:

### Pages
1. **🎨 Design System** — colors, type, buttons, cards, grid
2. **🏠 Home** — Desktop 1440×auto (content 1200)
3. **👤 About**
4. **⚙️ Services**
5. **📊 Case Studies** + **Case Detail**
6. **📝 Blog**
7. **✉️ Contact** + **Thank You**
8. **📱 Mobile** — 375px key sections only
9. **📱 Tablet** — 768px key sections only

### Frame width
- **Artboard:** 1440px wide (standard desktop)
- **Content container:** 1200px centered, 24px side padding on artboard = 120px margins each side at 1440

### 12-column grid (Figma)
- Columns: **12**
- Gutter: **24px**
- Margin: **120px** (left/right on 1440 frame)
- Column width: **68px** (calculated: (1200 - 11×24) / 12)

---

## Color styles (Figma variables)

| Token | Hex | Usage |
|-------|-----|--------|
| Primary | `#0F2744` | Headings, nav logo, CTA band, footer |
| Secondary | `#1D4F91` | Links, accents, stats, eyebrow |
| Background | `#FFFFFF` | Default sections |
| Background Light | `#F5F7FA` | Alternating sections |
| Text Primary | `#111827` | Body |
| Text Muted | `#6B7280` | Supporting copy |
| Border | `#E5E7EB` | Cards, dividers |

**Do not use:** gradients, glassmorphism, neon accents, illustration-heavy hero art.

---

## Typography (Figma text styles)

| Style name | Font | Size / Weight | Line height | Letter spacing |
|------------|------|---------------|-------------|----------------|
| H1 | Manrope | 52px / Bold (700) | 112% | -2% |
| H2 | Manrope | 40px / Bold | 120% | -2% |
| H3 | Manrope | 22px / SemiBold (600) | 130% | 0 |
| H4 | Manrope | 18px / SemiBold | 135% | 0 |
| Eyebrow | Inter | 12px / SemiBold (600) | 100% | +12% (uppercase) |
| Lead | Inter | 18px / Regular | 170% | 0 |
| Body | Inter | 16px / Regular | 160% | 0 |
| Body Small | Inter | 14px / Regular | 160% | 0 |
| Stat Number | Manrope | 44px / ExtraBold (800) | 100% | -3% |
| Button | Inter | 15px / SemiBold | — | 0 |

---

## Spacing system

| Token | Value | Use |
|-------|-------|-----|
| Section padding Y | 96px | Default section |
| Section padding Y (compact) | 72px | Page hero bottom |
| Block gap | 56px | Section header → content |
| Card padding | 28–40px | Cards |
| Grid gutter | 24px | All grids |
| Nav height | 72px | Fixed header |

**Border radius:** 12px (cards, buttons, inputs, images)  
**Shadow:** `0 4px 24px rgba(15, 39, 68, 0.06)` on card hover only — minimal

---

## Component library (Figma components)

Build as variants where noted:

1. **Button** — Primary / Secondary / White / Outline White  
2. **Card** — Default, Case Study (large), Service (with arrow)  
3. **Tag** — Industry label  
4. **Filter chip** — Default / Active  
5. **Nav bar** — Fixed, 72px, logo + 6 links + CTA  
6. **Footer** — 4-column dark  
7. **CTA band** — Primary background, 2-column  
8. **Form field** — Label + input + textarea + select  
9. **Stat block** — Number + label  
10. **Timeline item** — Dot + year + title + text  
11. **Metric box** — Before / After variants  

---

## Page-by-page section map (Tilda blocks)

### HOME (`index.html`)

| # | Section | Tilda implementation |
|---|---------|-------------------|
| 1 | Fixed navigation | **ME401** or Zero Block: flex row, position fixed, white bg, 1px border bottom |
| 2 | Hero 100vh | **Zero Block**: 2 columns (6+6 grid). Left: eyebrow, H1, lead, 2 buttons. Right: image/SVG (`hero-visual.svg`) |
| 3 | Industries (8 cards) | **Zero Block** or **FE501** cards: 4×2 grid, light gray section bg |
| 4 | Services preview (8) | **Zero Block**: 4×2 card grid, white bg |
| 5 | Case studies (4) | **Zero Block**: 2×2 large cards, light bg, stats row inside card |
| 6 | Why clients (5) | **Zero Block**: 5 equal columns, left border accent 3px `#1D4F91` |
| 7 | CTA band | **Cover block** or Zero Block: `#0F2744` bg, white text, 2 buttons |
| 8 | Footer | **ME401** footer or Zero Block |

### ABOUT

| Section | Tilda |
|---------|-------|
| Page hero | Cover, light bg |
| Portrait + bio | Zero Block 4+8 columns |
| Timeline + expertise | Zero Block 6+6 |
| Certifications | 3-column cards |
| Methodology | 4 columns with step numbers |
| Achievements | 4 stat boxes |
| Logo strip | Image row or text placeholders |
| Quote | Zero Block, left border accent |

### SERVICES

| Section | Tilda |
|---------|-------|
| Hero | Cover |
| Category cards | 4-column |
| Service blocks | Repeat: title + outcomes (3 col) + CTA button — use **T123** or Zero Block per service |
| Industry grid | 4 cards |
| CTA | Cover dark |

### CASE STUDIES

| Section | Tilda |
|---------|-------|
| Filter bar | Button group (Tilda filter or manual tabs) |
| Grid | 2-column case cards → link to detail page |
| Detail page | Hero dark + 8+4 content sidebar + metrics 4-col |

### BLOG

| Section | Tilda |
|---------|-------|
| Category chips | Horizontal buttons |
| Featured | 2-column editorial |
| Grid | **NE401** news grid or Zero Block 3 columns |

### CONTACT

| Section | Tilda |
|---------|-------|
| Contact info | Left column text |
| Form | **Tilda Forms** block — map fields exactly |
| Thank you | Separate page, minimal |

---

## Hero visualization (Figma / assets)

Use `assets/hero-visual.svg` or rebuild in Figma with:
- Light grid background `#F5F7FA`
- Line chart (stroke `#1D4F91`)
- Network nodes (fill `#0F2744`)
- Bar chart blocks
- KPI card white with border

**Style:** Abstract, analytical — not people illustrations.

---

## Mobile / tablet adaptation (Tilda)

Manual breakpoints in Tilda (no custom JS):

| Desktop | Tablet (960px) | Mobile (640px) |
|---------|----------------|----------------|
| 4-col grids → 2-col | 2-col | 1-col |
| 5-col why → stack | 2+2+1 or stack | 1-col |
| Hero 2-col → stack (text first) | stack | stack |
| Nav → hamburger (Tilda menu) | hamburger | hamburger |
| Section padding 96px → 64px → 48px | | |

---

## Zero Block layer naming convention

For developer handoff to Tilda:

```
ZB / Home / Hero / Left / H1
ZB / Home / Hero / Right / Visual
ZB / Home / Expertise / Card-01-SaaS
ZB / Global / Nav
ZB / Global / Footer
```

---

## Content placeholders

- **Brand:** Mercer Advisory (replace with client name)
- **Consultant:** Alex Mercer
- **Email:** hello@merceradvisory.com
- Portrait: 380×507px (3:4), professional executive photo

---

## Importing into Figma

1. Install **html.to.design** or **Anima** plugin (optional): import `index.html` as starting frame.
2. Or rebuild using this spec + side-by-side browser reference.
3. Apply color/text styles from tables above.
4. Detach and consolidate into components.

---

## What this prototype is NOT

- Not a Tilda export — build pages manually in Tilda using this map
- Not a React app — static HTML/CSS only
- Filters on Case Studies / Blog are visual only (static buttons); in Tilda use native catalog filters or T123 tabs

---

## File inventory

```
design/b2b-consultant/
├── DESIGN_SPEC.md          ← this file
├── index.html              ← Home
├── about.html
├── services.html
├── case-studies.html
├── case-study-detail.html
├── blog.html
├── contact.html
├── thank-you.html
├── css/
│   ├── design-system.css
│   └── layout.css
├── js/nav.js
└── assets/
    └── hero-visual.svg
```
