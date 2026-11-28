# Xeledif Educational Services — Website Project

A static marketing shopfront for **Xeledif Educational Services** and its operational learning product, **Xeledif Maths**.

The website introduces the service to parents and guardians, explains the UK-curriculum primary mathematics offer, demonstrates the LMS through approved and anonymised screenshots, and directs interested families to contact Xeledif. Existing pupils must also have a clear route to the LMS sign-in.

## Project status

This repository is a development hand-off specification. It is not the LMS itself and must not reproduce LMS lessons, exercises, scorecards, authentication, or pupil reports as interactive website features.

## Confirmed business facts

- Business: Xeledif Educational Services
- Product: Xeledif Maths
- Delivery: online-first; operated from Nigeria and available to pupils wherever they have internet access
- Curriculum: UK National Curriculum mathematics for Years 4–6
- Current live curriculum: Primary 4 (partially rolled out) and Primary 5
- In production: Primary 6, planned for 2026–2027
- LMS: operational; GitHub Pages front end with Firebase Authentication and Cloud Firestore
- Enrolment: interested parents contact Xeledif; do not imply open self-service registration
- Official email: xeledifeducationalservices@gmail.com
- WhatsApp: +2347049713910; international wa.me format: https://wa.me/2347049713910
- Initial shopfront hosting: GitHub Pages temporarily
- Logo: use the supplied editable SVG concept until a final brand mark is approved

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- No framework or build step unless the owner approves a documented reason
- GitHub Pages for initial static hosting
- Responsive layouts using CSS Grid and Flexbox

## Start here

1. Read `docs/PROJECT_BRIEF.md`.
2. Read `docs/BUSINESS_CONTENT.md` and preserve the factual distinctions between live, partially rolled out, and in-production content.
3. Read `docs/FUNCTIONAL_REQUIREMENTS.md`, `docs/DESIGN_GUIDELINES.md`, and `docs/TECHNICAL_SPECIFICATION.md`.
4. Follow `docs/IMPLEMENTATION_ROADMAP.md` and record completed work.
5. Follow `docs/AI_AGENT_INSTRUCTIONS.md` before making implementation decisions.

## Suggested page order

1. Home
2. Curriculum
3. The LMS
4. Contact
5. About
6. Progress Reports
7. Privacy notice, once the actual data collection and privacy arrangements have been confirmed
8. 404 page

## Contact and enrolment

The initial website should use a direct email link and WhatsApp link. Do not build a form that claims to submit successfully unless a real form-processing service has been configured and tested. The intended enrolment route is contact-led.

## Important content rules

- Do not invent fees, guarantees, accreditation, school partnerships, testimonials, results, staff qualifications, or learner numbers.
- Do not advertise video lessons, downloadable PDFs, certificates, live tutor chat, discussion forums, parent accounts, or formal examinations as available.
- Do not claim Primary 6 is live.
- Do not publish pupil names, email addresses, scores, reports, screenshots, or other identifying information.
- Any screenshot or sample report must be supplied or approved by the owner and anonymised before publication.
- Do not invent an LMS URL. Until supplied, label the LMS sign-in link as an implementation item and keep it out of production navigation, or use a clearly approved route once provided.
- The business domain is not yet selected. GitHub Pages is temporary hosting.

## Folder guide

See `docs/PROJECT_STRUCTURE.md` for the proposed website source structure and the purpose of each file.
