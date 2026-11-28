# UI/UX Design System

## 1. Design goals

The site should communicate credibility, educational value, clarity, warmth and modernity. Avoid visual clutter and overuse of animation.

## 2. Brand discovery

Before finalising the design, the Agent should ask the Project Owner for, or help establish:

- Logo or preferred wordmark.
- Brand colours, if any.
- Preferred visual style.
- Existing brand materials.
- Audience priorities.
- Website references or inspirations.
- Approved photography/screenshots.

Do not assume an existing brand palette.

## 3. Design tokens

Create CSS custom properties for:

- Primary, secondary and accent colours.
- Background and surface colours.
- Text and muted text colours.
- Border colours.
- Focus, success and error colours.
- Font families.
- Font scale.
- Spacing scale.
- Border radius.
- Shadows.
- Content widths.
- Breakpoints.

Example token structure (values to be chosen and approved):

```css
:root {
  --color-primary: /* approved value */;
  --color-secondary: /* approved value */;
  --color-accent: /* approved value */;
  --color-background: /* approved value */;
  --color-surface: /* approved value */;
  --color-text: /* approved value */;
  --color-muted: /* approved value */;
  --color-border: /* approved value */;
  --font-heading: /* selected stack */;
  --font-body: /* selected stack */;
  --space-1: /* token */;
  --space-2: /* token */;
  --space-3: /* token */;
  --space-4: /* token */;
  --radius-card: /* token */;
}
```

## 4. Typography

Typography should be readable on mobile and desktop. Establish a heading scale, body size, line-height, font weights and line-length limits. If an external font is used, record it in the dependency register and provide fallback fonts.

## 5. Layout

- Use responsive containers and fluid layouts.
- Prefer Flexbox and CSS Grid.
- Avoid fixed widths that cause overflow.
- Use consistent section spacing.
- Keep text line lengths comfortable.
- Ensure important CTAs are visible and clear.

## 6. Responsive behaviour

The design must be tested at these approximate viewport widths:

- 320px.
- 375px.
- 390px.
- 768px.
- 1024px.
- 1366px.
- 1440px.

The Agent may use additional breakpoints as justified by the design.

## 7. Components

Define consistent styling and behaviour for:

- Header.
- Navigation links.
- Mobile menu.
- Buttons.
- Cards.
- Service cards.
- Feature sections.
- CTA blocks.
- Form controls.
- Footer.
- FAQ/accordion, if used.

## 8. Accessibility

- Use semantic elements.
- Use descriptive link text.
- Ensure keyboard access.
- Provide visible focus styles.
- Use sufficient colour contrast.
- Avoid communicating meaning through colour alone.
- Provide alt text for meaningful images.
- Use empty alt text for decorative images.
- Respect `prefers-reduced-motion`.
- Label form controls and provide clear errors.

## 9. Motion

Motion should be subtle and purposeful. Avoid animation that interferes with reading, navigation or accessibility. Respect reduced-motion preferences.

## 10. Review checklist

- Does the site look consistent across pages?
- Does the hierarchy make the primary action clear?
- Is content readable on small screens?
- Are images relevant and properly sized?
- Does the design feel appropriate for an education company?
- Are interactions discoverable?
- Is the design accessible?
