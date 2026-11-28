# Technical Architecture

## 1. Architecture decision

The initial website will use a static frontend architecture:

- HTML5 for page structure.
- CSS3 for layout and styling.
- Vanilla JavaScript for interactions.
- Static assets for imagery, icons and media.
- Git and GitHub for source control.
- A free static hosting provider, to be selected after a current comparison.

No backend, database or application server is required for the initial scope.

## 2. High-level architecture

```mermaid
flowchart TD
    V[Visitor] --> B[Browser]
    B --> H[Static Hosting / CDN]
    H --> P[HTML Pages]
    H --> C[CSS]
    H --> J[JavaScript]
    H --> A[Images and Other Assets]
    B --> E[External Integrations]
    E --> W[WhatsApp]
    E --> M[Email]
    E --> F[Approved Form Service]
    E --> S[Social Platforms]
```

## 3. Technology baseline

| Technology | Role | Decision |
|---|---|---|
| HTML5 | Semantic page structure | Required |
| CSS3 | Visual layout and responsive styles | Required |
| Vanilla JavaScript | UI behaviour and validation | Required |
| Git | Version history | Required |
| GitHub | Remote repository | Preferred |
| VS Code | Local editor | Suggested |
| Static hosting | Public deployment | Required; provider TBD |

Optional external dependencies should be evaluated before use. Prefer native browser functionality if it can achieve the same result.

## 4. Proposed directory structure

```text
xeledif-website/
├── index.html
├── about.html
├── services.html
├── lms.html
├── contact.html
├── privacy.html
├── 404.html
├── css/
│   ├── styles.css
│   ├── components.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── navigation.js
│   └── forms.js
├── assets/
│   ├── images/
│   ├── icons/
│   ├── logos/
│   └── social/
├── docs/
├── README.md
├── .gitignore
├── robots.txt
└── sitemap.xml
```

The Agent may adjust this structure if needed. For a small static site, splitting files should be based on maintainability rather than arbitrary complexity.

## 5. Page/component strategy

Shared elements should be consistent across pages:

- Header/navigation.
- Footer.
- Page container.
- Buttons.
- Cards.
- CTA blocks.
- Form controls.
- Responsive menu.

Because standard static HTML does not provide built-in component templating, the Agent should avoid introducing a framework merely to reuse small fragments. It may use a practical copy-and-maintain strategy or a build-free approach. If duplication becomes substantial, the Agent should present options and explain any proposed tool/build dependency before adopting it.

## 6. JavaScript strategy

JavaScript should be modular and limited to behaviour such as:

- Mobile menu.
- Form validation and submission feedback.
- FAQ accordion if included.
- Minor interactive features.
- Progressive enhancement.

Avoid inline event handlers where practical. Use accessible controls and event listeners.

## 7. Integration boundaries

Possible external integrations:

- WhatsApp.
- Email.
- Form service.
- Social media.
- Optional analytics.

No external integration should be represented as functional until configured and tested.

## 8. Security and privacy

- Never place secret API keys in frontend files.
- Do not collect sensitive information unless necessary and approved.
- Validate form input.
- Avoid unsafe HTML injection.
- Review third-party scripts and privacy impact.
- Use HTTPS on deployment.
- Keep dependency count low.

## 9. Architectural decision records

Significant choices are recorded in `DECISION_LOG.md`, including options considered and consequences.
