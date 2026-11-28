# QA and Test Plan

## 1. Purpose

This plan provides a repeatable approach for testing the website before deployment and after significant changes.

## 2. Test categories

- Functional.
- Responsive/layout.
- Browser compatibility.
- Accessibility.
- Performance.
- Content and SEO.
- Security/privacy review.
- Deployment verification.

## 3. Test case register

| Test ID | Area | Test | Expected result | Status | Notes |
|---|---|---|---|---|---|
| TC-001 | Navigation | Open homepage | Page loads without critical error | Pending | |
| TC-002 | Navigation | Open each primary page from navigation | Correct page opens | Pending | |
| TC-003 | Navigation | Use keyboard to navigate links | Links are reachable and focus visible | Pending | |
| TC-004 | Mobile | Open menu at mobile width | Menu opens and is operable | Pending | |
| TC-005 | Mobile | Close menu | Menu closes; state is correct | Pending | |
| TC-006 | Links | Click internal links | Correct destinations | Pending | |
| TC-007 | Contact | Click email link | Mail handler opens with correct address | Pending | |
| TC-008 | Contact | Click WhatsApp link | Correct destination opens | Pending | |
| TC-009 | Form | Submit valid form data | Submission succeeds or clear fallback appears | Pending | |
| TC-010 | Form | Submit invalid/missing data | Accessible validation feedback appears | Pending | |
| TC-011 | Form | Verify service endpoint | Actual provider receives test submission | Pending | |
| TC-012 | Responsive | Test 320px viewport | No unintended overflow; content usable | Pending | |
| TC-013 | Responsive | Test 375/390px | Layout remains usable | Pending | |
| TC-014 | Responsive | Test 768px | Layout adapts appropriately | Pending | |
| TC-015 | Responsive | Test 1024/1366/1440px | Layout adapts appropriately | Pending | |
| TC-016 | Accessibility | Review heading structure | Logical heading hierarchy | Pending | |
| TC-017 | Accessibility | Review images | Meaningful alt text or decorative empty alt | Pending | |
| TC-018 | Accessibility | Review forms | Labels and errors are accessible | Pending | |
| TC-019 | Accessibility | Review focus and contrast | Focus is visible; contrast reviewed | Pending | |
| TC-020 | SEO | Review page metadata | Unique titles/descriptions where appropriate | Pending | |
| TC-021 | SEO | Review social metadata | Preview metadata is configured | Pending | |
| TC-022 | SEO | Review sitemap and robots | Files reflect deployment configuration | Pending | |
| TC-023 | Performance | Review assets | Images optimised; avoid excessive scripts | Pending | |
| TC-024 | Browser | Test supported browser(s) | Critical functionality works | Pending | |
| TC-025 | Deployment | Open live URL | Site loads over HTTPS | Pending | |
| TC-026 | Deployment | Test live links/forms | Live functions work | Pending | |
| TC-027 | Content | Review factual claims | Claims are approved and accurate | Pending | |
| TC-028 | Privacy | Review data collection | Collection is minimised and disclosed as needed | Pending | |

## 4. Viewport checklist

| Width | Device category | Status |
|---|---|---|
| 320px | Small phone | Pending |
| 375px | Phone | Pending |
| 390px | Phone | Pending |
| 768px | Tablet | Pending |
| 1024px | Tablet/small desktop | Pending |
| 1366px | Desktop | Pending |
| 1440px | Large desktop | Pending |

## 5. Defect severity

- **Critical:** Website or key pathway unusable, security/privacy issue, or serious failure. Must be resolved before launch.
- **High:** Major function or content pathway is broken. Resolve before launch unless explicitly accepted.
- **Medium:** Noticeable defect with a workaround. Resolve or document.
- **Low:** Minor cosmetic or non-blocking issue. May be deferred.

## 6. Test reporting

A test report should state:

- Test date.
- Build/revision tested.
- Tester or Agent.
- Test cases executed.
- Passed/failed/blocked.
- Defects.
- Retest results.
- Known limitations.
- Recommendation.

The Agent must not claim a test passed if it was not executed.
