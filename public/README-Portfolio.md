# Senior Backend Laravel Engineer — Portfolio Brand Assets

This package contains the proposed visual identity and design assets for a personal portfolio website for a Senior Backend Engineer specializing in Laravel and PHP. It is designed around a clean, editorial portfolio style with two complete appearance modes: **Light** and **Dark**.

The visual direction is intended to feel mature, technical, calm, and trustworthy. It uses restrained color, strong typography, generous spacing, and clear content hierarchy so that engineering experience, production projects, architecture decisions, and technical expertise remain the focus.

Reference: [kareemkhaled.com](https://kareemkhaled.com/)

> The reference URL identifies the portfolio as a Senior Backend Developer website. The live page did not expose readable page content during inspection, so the palette and asset guidance below are a proposed interpretation for this Laravel-focused portfolio rather than a claim to reproduce its exact implementation.

## Structure

- `logos/svg/` — editable horizontal, vertical, large, and small logo lockups (light/dark)
- `logos/png/` — PNG exports of logo lockups (if generated)
- `icons/svg/` — icon-only logo and favicon artwork (light/dark)
- `icons/png/` — PNG exports of icon-only artwork (if generated)
- `splash/` — light/dark splash-screen and social-preview artwork (SVG and PNG if generated)
- `brand/` — CSS design tokens and JSON color palettes for both appearance modes
- `typography/` — type scale, font files (if self-hosted), and usage guide

## Brand Direction

**Positioning:** Senior Backend Engineer · Laravel · PHP · API & Systems Architecture

**Personality:** Experienced, precise, dependable, thoughtful, and pragmatic.

**Visual principles:**
- Keep the interface minimal and content-led.
- Use a warm, subtle neutral foundation instead of a stark, generic developer-template look.
- Use green as the signature engineering accent, with a restrained amber secondary accent.
- Use monospaced typography selectively for code, metadata, labels, and technical details.
- Present projects as engineering case studies, emphasizing problems, architecture, implementation, and outcomes.
- Keep decorative effects subtle; prioritize legibility and performance.

## Color Palette

The Light and Dark themes share semantic token names but use different values. Components should reference semantic tokens rather than hard-coded hex values.

### Light Mode

| Token | Value | Usage |
|---|---|---|
| `--color-background` | `#F7F8F5` | Main page background |
| `--color-surface` | `#FFFFFF` | Cards, navigation, and panels |
| `--color-surface-muted` | `#EEF2ED` | Secondary sections and subtle fills |
| `--color-text-primary` | `#17211C` | Headings and primary text |
| `--color-text-secondary` | `#65736B` | Body supporting text |
| `--color-text-muted` | `#87938B` | Metadata and captions |
| `--color-border` | `#E1E8E1` | Dividers and component borders |
| `--color-primary` | `#167A5A` | Primary actions, links, active states |
| `--color-primary-hover` | `#116548` | Primary hover state |
| `--color-accent` | `#C8954A` | Small highlights and decorative details |
| `--color-success` | `#23845D` | Success and availability indicators |
| `--color-danger` | `#C64F4F` | Errors and destructive states |

### Dark Mode

| Token | Value | Usage |
|---|---|---|
| `--color-background` | `#101A16` | Main page background |
| `--color-surface` | `#17241E` | Cards, navigation, and panels |
| `--color-surface-muted` | `#1D2D25` | Secondary sections and subtle fills |
| `--color-text-primary` | `#EAF2EC` | Headings and primary text |
| `--color-text-secondary` | `#A7B7AC` | Body supporting text |
| `--color-text-muted` | `#7F9487` | Metadata and captions |
| `--color-border` | `#2B4035` | Dividers and component borders |
| `--color-primary` | `#67D6A3` | Primary actions, links, active states |
| `--color-primary-hover` | `#83E2B6` | Primary hover state |
| `--color-accent` | `#E4B86A` | Small highlights and decorative details |
| `--color-success` | `#67D6A3` | Success and availability indicators |
| `--color-danger` | `#F08080` | Errors and destructive states |

### Theme Tokens

Example CSS variables:

```css
:root,
[data-theme="light"] {
  color-scheme: light;
  --color-background: #F7F8F5;
  --color-surface: #FFFFFF;
  --color-surface-muted: #EEF2ED;
  --color-text-primary: #17211C;
  --color-text-secondary: #65736B;
  --color-text-muted: #87938B;
  --color-border: #E1E8E1;
  --color-primary: #167A5A;
  --color-primary-hover: #116548;
  --color-accent: #C8954A;
}

[data-theme="dark"] {
  color-scheme: dark;
  --color-background: #101A16;
  --color-surface: #17241E;
  --color-surface-muted: #1D2D25;
  --color-text-primary: #EAF2EC;
  --color-text-secondary: #A7B7AC;
  --color-text-muted: #7F9487;
  --color-border: #2B4035;
  --color-primary: #67D6A3;
  --color-primary-hover: #83E2B6;
  --color-accent: #E4B86A;
}
```

## Typeface

Use **Plus Jakarta Sans** for headings and prominent interface text, **Inter** for body copy and UI labels, and **JetBrains Mono** for code snippets, technical metadata, and stack labels.

- Plus Jakarta Sans: expressive but professional headings.
- Inter: highly legible paragraphs, navigation, forms, and UI copy.
- JetBrains Mono: code, terminal-style details, version numbers, and technical annotations.

The CSS can import these families from Google Fonts. For production/offline use, download the required font weights and self-host WOFF2 files in the application.

### Typography Scale

| Style | Size | Weight | Suggested usage |
|---|---:|---:|---|
| Display | 64 px | 700 | Main hero statement |
| H1 | 48 px | 700 | Page title |
| H2 | 36 px | 700 | Main section headings |
| H3 | 24 px | 600 | Card and subsection headings |
| H4 | 20 px | 600 | Smaller component headings |
| Body Large | 18 px | 400 | Introductory paragraphs |
| Body | 16 px | 400 | Standard content |
| Small | 14 px | 400–500 | Supporting text and labels |
| Caption | 12 px | 500 | Metadata |
| Code | 13–14 px | 400 | Code and technical details |

## Portfolio Content Direction

The visual system should support the following portfolio areas:

- **Hero:** Senior Backend Laravel Engineer positioning, concise value proposition, availability, and clear contact/CV actions.
- **About:** Engineering philosophy, professional summary, and areas of focus.
- **Expertise:** Laravel, PHP, API engineering, database design, queues, caching, testing, security, and deployment.
- **Selected Projects:** Production-oriented project cards with role, domain, stack, and project status.
- **Case Studies:** Problem, constraints, architecture, technical decisions, implementation, challenges, and measurable outcomes.
- **Experience:** Career timeline, responsibilities, and verified achievements.
- **Technical Writing:** Articles, engineering notes, and knowledge sharing (if available).
- **Contact:** Direct email, professional profiles, and a focused inquiry form.

Use real project information, links, testimonials, and metrics only. Do not add placeholder achievements as if they were verified facts.

## UI Guidelines

- Use a centered content container with a maximum width around `1200px`.
- Use a 12-column desktop grid with consistent gutters.
- Use a 4px base spacing scale.
- Use generous section spacing and restrained card decoration.
- Suggested radii: 8px for controls, 12px for cards, and 16px for larger panels.
- Prefer subtle borders over heavy shadows.
- Keep motion short and purposeful; support reduced-motion preferences.
- Design responsive layouts for desktop, tablet, and mobile.
- Ensure text and interactive controls meet WCAG AA contrast requirements.
- Persist the visitor's Light/Dark preference when the implementation supports it, and respect the operating-system preference on first visit.

## Notes

SVG is the master format and can be edited in Figma, Illustrator, or Inkscape. PNG exports are convenience previews. Keep logo artwork independent of theme-specific backgrounds where possible, and provide light/dark logo variants for contrast.

The palette and typography are proposed design tokens. Review them in real page layouts and verify contrast before production. The final logo, personal identity, content, and any project claims should be reviewed and approved by the portfolio owner before public release.
