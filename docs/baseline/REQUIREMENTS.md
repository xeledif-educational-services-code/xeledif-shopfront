# Requirements and Acceptance Criteria

Requirement identifiers are stable. If a requirement changes, update its description, acceptance criteria and status.

## Functional requirements

| ID | Requirement | Acceptance criteria | Priority |
|---|---|---|---|
| FR-001 | Homepage | Introduces the business, value proposition, services, LMS and CTA using approved content. | Must |
| FR-002 | About page | Presents approved background, mission, vision, values and approach as available. | Must |
| FR-003 | Services page | Describes approved services, audiences and benefits; offers relevant next steps. | Must |
| FR-004 | LMS showcase | Presents approved LMS features, screenshots/media and link/demo CTA if available. | Must |
| FR-005 | Contact page | Provides approved contact methods and/or a configured inquiry form. | Must |
| FR-006 | Site navigation | Links to primary pages; current page is discernible; mobile menu is operable. | Must |
| FR-007 | Contact mechanism | Contact links work or form submission is connected to a real service and tested. | Must |
| FR-008 | Social sharing | Important pages include appropriate social metadata and share image when available. | Should |
| FR-009 | Responsive layout | Layout adapts to mobile, tablet and desktop without unintended overflow. | Must |
| FR-010 | SEO | Titles, descriptions, headings, alt text, sitemap and robots directives are appropriate. | Should |
| FR-011 | Error page | Custom 404 is provided where supported by hosting. | Should |
| FR-012 | Footer | Includes appropriate business, navigation, contact and legal links. | Must |
| FR-013 | CTA consistency | CTA labels and destination actions are clear and consistent. | Should |
| FR-014 | Media | Images/media are optimised and usage rights or permissions are recorded. | Must |
| FR-015 | Content integrity | No invented claims, testimonials, credentials, results or business facts. | Must |

## Non-functional requirements

| ID | Requirement | Acceptance criteria | Priority |
|---|---|---|---|
| NFR-001 | Performance | Images are optimised; scripts and styles are not unnecessarily heavy; performance issues are reviewed. | Must |
| NFR-002 | Accessibility | Semantic structure, keyboard access, focus visibility, labels, contrast and reduced motion are considered. | Must |
| NFR-003 | Security | No secrets in frontend/repository; unnecessary scripts avoided; HTTPS used after deployment. | Must |
| NFR-004 | Maintainability | Files are logically organised; naming and coding conventions are consistent. | Must |
| NFR-005 | Compatibility | Testing covers current major browsers available to the team. | Should |
| NFR-006 | Cost | No paid service is introduced without owner approval. | Must |
| NFR-007 | Privacy | Data collection is minimised; privacy notice and consent requirements are reviewed where applicable. | Must |
| NFR-008 | Reliability | Broken links, console errors and failed interactions are reviewed before launch. | Must |

## Content requirements

Content must be provided or approved for:

- Company description.
- Tagline/value proposition.
- Mission and vision, if used.
- Services.
- LMS features and benefits.
- Contact details.
- Social links.
- Logo and brand assets.
- Images, screenshots and media.
- Testimonials, if used.
- Privacy-related content, if data is collected.

## Acceptance criteria for launch

- All Must requirements are implemented or formally deferred with owner approval.
- All pages have approved content.
- Navigation and CTA links are tested.
- Inquiry mechanism is tested end-to-end or replaced with clearly functioning direct contact links.
- Responsive checks are completed.
- Accessibility review is documented.
- SEO metadata is reviewed.
- Critical/high defects are resolved or explicitly accepted.
- Deployment and HTTPS are verified.
- Project documentation is updated.
