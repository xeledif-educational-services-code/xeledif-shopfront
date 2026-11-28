# Functional Requirements

## 1. Global requirements

- Responsive header and footer on all pages.
- Navigation links work on desktop and mobile.
- Current page is identifiable in navigation.
- All pages have meaningful titles and one clear H1.
- Contact links use the confirmed email and WhatsApp details.
- Buttons and links have visible keyboard focus.
- Images have appropriate alternative text.
- No empty social links, dead buttons, fake form success messages, or invented LMS destinations.

## 2. Header

- Show a text-based Xeledif wordmark using the supplied SVG concept.
- Show primary navigation.
- Show a clear contact CTA.
- Provide an accessible mobile menu with button semantics, `aria-expanded`, and `aria-controls`.
- Mobile menu must close after a navigation link is selected and be usable by keyboard.
- Add an existing-pupil LMS sign-in link only when a verified URL is supplied.

## 3. Contact interactions

Email:
- Use `mailto:xeledifeducationalservices@gmail.com`.

WhatsApp:
- Use `https://wa.me/2347049713910`.
- A prefilled message is optional.
- Open external destinations safely; use `rel="noopener noreferrer"` where a new tab is used.

## 4. Content availability labels

Where curriculum coverage is shown, use clear labels:
- “Available” for Primary 5.
- “Partially available” for Primary 4.
- “In production for 2026–2027” for Primary 6.

Do not use a single “Available now” label for all three years.

## 5. LMS feature descriptions

Explain the following as informational content:
- Magic-link sign-in
- Structured lesson steps
- Ten auto-marked multiple-choice exercises per lesson
- Optional Practice Zone, up to ten questions per session from an approximately 50-question per-lesson pool
- Hints linked to worked examples
- Scorecard and cumulative/current score view
- Printable progress reports
- Teacher dashboard synchronisation

The public website must not connect directly to Firestore or request pupil credentials.

## 6. Images and evidence

- Use real screenshots supplied or approved by the owner.
- Anonymise pupil names, emails, identifiers, scores, and other personal data unless explicit written permission and a lawful basis for publication are confirmed.
- Optimise image sizes and use descriptive alt text.
- If approved assets are unavailable, omit the visual rather than create fake evidence.

## 7. Forms

No form backend has been selected. Initial implementation should not include a form that appears to submit data. A simple email CTA and WhatsApp CTA are sufficient.

If a form is later approved:
- Identify the processing service and where submissions are stored.
- Collect only necessary fields.
- Provide clear consent/privacy information where required.
- Validate fields accessibly.
- Show success only after the service confirms success.
- Show actionable errors on failure.
- Test the complete submission path before launch.

## 8. Performance and browser support

- Avoid unnecessary JavaScript and third-party libraries.
- Use optimised images and system fonts initially.
- Test current Chrome, Edge, Firefox, and Safari where available.
- Ensure mobile layouts work at narrow widths without horizontal overflow.
