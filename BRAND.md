# Brand: Neil Gualiza portfolio

**Personality:** practical, clear, warm. Voice: plain words, first person, say what the client gets ("You get a working app"), no buzzwords.

## Color roles (tokens in `src/app/globals.css`, names in `tailwind.config.ts`)
| Token | Use | Not for |
|---|---|---|
| `paper` | page background | |
| `surface` | form, screenshot frames | whole sections |
| `ink` / `ink-soft` / `ink-muted` | headings / long text / labels and meta | |
| `line` | borders, dividers | |
| `brand` (forest green) | buttons, links, active nav, focus ring | decoration, large backgrounds |
| `brand-soft` | tech tags | buttons |
| `mark` (yellow) | the highlighter underline on one word per heading | text, buttons |
| `night` | the Contact band only | other sections |
| `success` / `danger` | form result messages | |

## Type
- Display: Bricolage Grotesque (headings, 600–800)
- Body: Geist (16 px base, 1.6 line height)
- Mono: Geist Mono, small uppercase section labels (`01 / Services`) – a nod to the old terminal portfolio.
- Scale: 12 / 14 / 16 / 18 / 24 / 32 / 44 / 60

## Shape
- Radius: 4 (tags) · 8 (buttons, inputs) · 14 (screenshots, form). Shadow only on screenshots and the mobile menu (`shadow-overlay`).
- Spacing: Tailwind 4 px scale; sections use 96 px vertical padding on desktop, 64 px on phones.
- Icons: `react-icons/fi` (Feather, 1 stroke) only. Brand logos from `react-icons/si` only for GitHub/Facebook.
