# Changelog

## 0.1.1 — 2026-12-13

- Read Organization structured data inside `@graph`, including `sameAs`, telephone and WhatsApp contact points, without treating Organization as LocalBusiness.
- Normalize Schema.org type URLs such as `https://schema.org/Organization`.
- Retry transient network, timeout, rate-limit and server failures once.
- Fetch the homepage before supporting files and raise the default timeout to 15 seconds for slower websites.
- Deduplicate official profile links.
- Treat question marks alone as a warning instead of a complete FAQ.

## 0.1.0 — 2026-12-13

- First public release.
- Homepage audit with a 0–100 score and evidence for 21 checks.
- Markdown, JSON and standalone HTML reports.
- English and Brazilian Portuguese reports.
- Composite GitHub Action.
- Zero runtime dependencies.
