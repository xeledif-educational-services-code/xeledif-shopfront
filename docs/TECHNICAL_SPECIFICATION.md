# Technical Specification

## 1. Stack

Shopfront:
- HTML5
- CSS3
- Vanilla JavaScript
- GitHub Pages initial hosting

Do not add React, Vue, Angular, Bootstrap, Tailwind, a package manager, or a build pipeline unless a real requirement justifies it and the owner approves the change.

## 2. Relationship to the LMS

The LMS is a separate application:
- Front end: HTML, CSS, vanilla JavaScript
- Hosting: GitHub Pages
- Authentication: Firebase Authentication using email magic links
- Data: Cloud Firestore
- Curriculum assets: JavaScript lesson and question pools
- Validation: GitHub Actions workflow

The shopfront must link to the LMS, not embed or duplicate it. The shopfront must not access Firestore, handle magic-link authentication, or collect pupil credentials.

## 3. Hosting and deployment

- Initial hosting: GitHub Pages temporarily.
- Domain: not selected yet.
- Do not invent a custom domain or LMS URL.
- Configure relative asset paths so the website works when hosted under a GitHub Pages repository path.
- Confirm the GitHub Pages base path and repository name during deployment.
- Use HTTPS.
- Include a 404 page where supported by the chosen GitHub Pages configuration.

## 4. Suggested implementation

- Shared CSS in `assets/css/styles.css`.
- Shared JavaScript in `assets/js/main.js`.
- Use semantic HTML landmarks.
- Keep content in HTML initially; no content-management system is required.
- Use CSS custom properties for the palette and spacing.
- Use progressive enhancement: core content and navigation links should remain usable if JavaScript is unavailable.

## 5. Security and privacy

- Never include Firebase service credentials, private keys, API secrets, or pupil data in the shopfront repository.
- Do not copy LMS data or screenshots containing identifiable pupil information.
- Do not add analytics, advertising scripts, tracking pixels, or third-party embeds without owner approval.
- External links should be reviewed.
- Do not collect personal information through a front-end-only form.
- If a form or analytics is later introduced, document the data collected, processor, retention, and privacy notice before deployment.

## 6. SEO basics

Each page should have:
- Unique, accurate `<title>`
- Relevant meta description
- One descriptive H1
- Semantic headings
- Descriptive internal link text
- Open Graph metadata where useful
- Favicon using the approved logo concept or a simplified derivative

Do not add fabricated ratings, review schema, organisation credentials, or educational accreditation structured data.

## 7. Quality checks

- Validate HTML and CSS.
- Check all local links and assets.
- Test email and WhatsApp links.
- Test keyboard navigation and focus visibility.
- Test mobile navigation.
- Check colour contrast.
- Check page layout at mobile, tablet, and desktop widths.
- Confirm no personal pupil data is committed.
- Confirm all curriculum status statements are accurate.
