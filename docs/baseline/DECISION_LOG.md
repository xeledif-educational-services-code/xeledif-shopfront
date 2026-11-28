# Architecture and Project Decision Log

Record meaningful decisions. Add entries at the top or maintain chronological order.

## Decision record template

- **ID:** ADR-XXX
- **Date:** YYYY-MM-DD
- **Status:** Proposed / Accepted / Rejected / Superseded
- **Decision:** Brief statement.
- **Context:** Why is this decision needed?
- **Options considered:** Alternatives.
- **Reason:** Why was this selected?
- **Consequences:** Benefits, limitations and risks.
- **Approval:** Project Owner approval, if required.

## Initial decisions

### ADR-001 — Static frontend baseline

- **Status:** Accepted as project baseline
- **Decision:** Use HTML5, CSS3 and Vanilla JavaScript for the initial marketing website.
- **Context:** The project aims for zero or near-zero cost and does not require server-side LMS functionality.
- **Options considered:** Static website, frontend framework with build tooling, backend/CMS.
- **Reason:** Static architecture minimises hosting, complexity and maintenance requirements for a marketing showcase.
- **Consequences:** Forms and other data-driven features may require external services; content updates are made in source files unless a CMS is later approved.

### ADR-002 — Separate marketing website from LMS

- **Status:** Accepted as project baseline
- **Decision:** The marketing website will link to and showcase the LMS rather than implement LMS features.
- **Context:** The website's purpose is marketing and customer acquisition.
- **Reason:** Keep scope and cost manageable.
- **Consequences:** LMS access, authentication and course functionality remain outside this repository.
