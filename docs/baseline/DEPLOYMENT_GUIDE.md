# Deployment Guide

## 1. Purpose

This guide documents the deployment of the static website. Hosting provider selection is pending verification of current features, terms and free-tier limitations.

## 2. Hosting evaluation criteria

Compare candidate providers using:

- Free-tier availability and limitations.
- HTTPS/SSL.
- GitHub integration.
- Custom domain support.
- Static asset delivery.
- Redirects and headers.
- Custom 404 support.
- Form capabilities, if relevant.
- Ease of redeployment.
- Account and usage constraints.

Potential providers include Cloudflare Pages, GitHub Pages and Netlify. Do not assume that historical free-tier details remain current; verify before selecting.

## 3. Pre-deployment checklist

- [ ] Owner-approved content.
- [ ] Core pages complete.
- [ ] Test plan reviewed and executed.
- [ ] Critical/high defects resolved or formally accepted.
- [ ] Inquiry pathway tested.
- [ ] Links checked.
- [ ] SEO metadata checked.
- [ ] Social metadata checked.
- [ ] Images optimised.
- [ ] Sitemap and robots configuration reviewed.
- [ ] No secrets committed.
- [ ] Git working tree reviewed.
- [ ] README updated.
- [ ] Deployment provider selected and terms verified.

## 4. Deployment procedure

The Agent should provide provider-specific steps after selection. General process:

1. Confirm the repository and deployment branch.
2. Create or access the hosting account with owner approval.
3. Connect the repository or upload the approved static files.
4. Configure build/output settings if required.
5. Deploy.
6. Confirm the deployment status.
7. Open the public URL.
8. Verify each page and navigation.
9. Verify contact links and form submission.
10. Verify HTTPS.
11. Verify social preview metadata.
12. Document the URL and deployment configuration.

## 5. Custom domain

A custom domain is optional and not part of the zero-budget baseline. Purchasing a domain requires approval. DNS changes must be documented and verified.

## 6. Email

Distinguish between:

- Forwarding an address to an existing inbox.
- Hosting a mailbox.
- Sending from a custom address.

A domain and provider configuration may be required. Verify current service terms before recommending a solution.

## 7. Rollback

Document the previous known-good deployment or Git revision. If a release causes a serious problem, restore the prior version using the hosting provider's supported procedure and record the rollback.

## 8. Post-deployment verification

- [ ] HTTPS works.
- [ ] Homepage loads.
- [ ] Each page loads.
- [ ] Navigation works.
- [ ] Mobile layout works.
- [ ] Inquiry mechanism works.
- [ ] Images load.
- [ ] No obvious console errors.
- [ ] 404 behaviour is acceptable.
- [ ] Social sharing preview is checked.
- [ ] Deployment URL is recorded.
