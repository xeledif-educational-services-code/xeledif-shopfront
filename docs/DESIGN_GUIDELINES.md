# Design Guidelines

## 1. Brand direction

The website should feel:
- Clean
- Warm and welcoming
- Academically serious
- Calm and trustworthy
- Modern, without looking like a game or a corporate banking site

The design should reassure parents while remaining approachable to primary-school pupils.

## 2. Colour palette

Use the existing LMS colours as the source of truth.

| Role | Colour | Hex |
|---|---|---|
| Primary | Deep purple | `#5B21B6` |
| Secondary | Teal | `#1D9E75` |
| Blue accent | Blue | `#378ADD` |
| Amber accent | Amber | `#BA7517` |
| Green accent | Green | `#639922` |
| Coral accent | Coral | `#D85A30` |
| Pink accent | Pink | `#D4537E` |
| Main text | Ink | `#1A1A1A` |
| Secondary text | Grey | `#555555` |
| Border | Light grey | `#DDDDDD` / `#E5E5E5` |
| Background | White | `#FFFFFF` |
| Soft background | Light neutral | `#F5F5F5` / `#F8F8F8` |

Use purple as the main brand/action colour and teal as the secondary accent. Other colours should be used sparingly and consistently. Check text/background contrast; do not assume every palette combination is accessible.

## 3. Typography

Use a system font stack initially:

`-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`

Use readable body text, clear heading hierarchy, comfortable line spacing, and sensible line lengths. A webfont may be introduced later if the owner approves it.

## 4. Layout

- Mobile-first responsive design.
- Use CSS Grid and Flexbox.
- Maintain generous white space.
- Use consistent content widths and spacing.
- Use cards only where they help organise curriculum, features, or steps.
- Avoid excessive rounded elements, gradients, animations, or decorative effects.
- Keep important contact actions visible and easy to use.

## 5. Logo and wordmark

Use `assets/xeledif-wordmark.svg` as an initial editable concept. It combines a simple open-book motif with a rising mathematical/sun mark and the Xeledif name. This is a working concept, not a final registered brand identity. Keep it easy to replace.

## 6. Icon and emoji use

Use icons only when they improve scanning or comprehension. Emoji may be used sparingly, but should not make the website feel like a game. Preserve meaning-first use rather than decorative colour coding.

## 7. Components

Create reusable CSS patterns for:
- Header and mobile navigation
- Buttons and text links
- Hero section
- Feature cards
- Curriculum availability labels
- Step-by-step learning process
- Contact panel
- Footer

Avoid introducing a CSS framework for this small static website.
