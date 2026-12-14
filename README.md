# Tocan Presence Check

[![CI](https://github.com/gcosendey-oss/tocan-presence-check/actions/workflows/ci.yml/badge.svg)](https://github.com/gcosendey-oss/tocan-presence-check/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**Audit whether AI assistants can find, understand and recommend a local business.**

Tocan Presence Check is a zero-dependency Node.js CLI. It reads a business homepage plus `robots.txt`, `sitemap.xml` and `llms.txt`, then produces a 0–100 score with evidence and priority fixes.

[Português](README.pt-BR.md)

## Quick start

Run it directly from GitHub:

```bash
npx github:gcosendey-oss/tocan-presence-check https://example.com
```

Portuguese report:

```bash
npx github:gcosendey-oss/tocan-presence-check https://example.com --lang pt-BR
```

HTML report:

```bash
npx github:gcosendey-oss/tocan-presence-check https://example.com \
  --format html \
  --output presence-report.html
```

JSON for automation:

```bash
npx github:gcosendey-oss/tocan-presence-check https://example.com --format json
```

## What it checks

### Identity

- Page title and meta description
- Page language
- Canonical URL
- Open Graph metadata

### Contact

- Clickable phone number
- WhatsApp link
- Visible street address
- Map and official profile links

### Local information

- `LocalBusiness` JSON-LD or a specific subtype
- Postal address in structured data
- Geographic coordinates
- Opening hours

### Content for AI assistants

- FAQ content or `FAQPage` structured data
- Services, products and service area described in visible text
- Official profiles in `sameAs`

### Discoverability

- `robots.txt`
- XML sitemap
- `llms.txt`
- Mobile viewport
- HTTPS

## GitHub Action

```yaml
- uses: gcosendey-oss/tocan-presence-check@main
  with:
    url: https://example.com
    lang: en
    fail-under: "70"
    output: presence-report.json
```

The action exposes the numeric result as the `score` output.

## Local development

Requires Node.js 18 or newer. There are no runtime dependencies.

```bash
git clone https://github.com/gcosendey-oss/tocan-presence-check.git
cd tocan-presence-check
npm test
node bin/tocan-presence-check.js https://example.com --lang pt-BR
```

## Scope and limitations

- The audit reads the supplied homepage and standard discovery files. It does not crawl the whole website yet.
- It does not scrape Google Maps or any AI assistant.
- A high score means the public website signals are complete and machine-readable. It does **not** guarantee ranking, citation or recommendation.
- Structured data should always match the visible business information.

## Roadmap

- [ ] Crawl contact, about, services and FAQ pages
- [ ] Compare name, address and phone across pages
- [ ] Generate a starter `llms.txt` and LocalBusiness JSON-LD
- [ ] Add schema validation warnings with field-level guidance
- [ ] Publish to npm
- [ ] Add a hosted Tocan report for local businesses

## Why Tocan built this

Tocan helps local businesses in Palmas, Brazil, become easier for customers and AI assistants to find, understand and contact. This open-source checker is the free diagnostic layer; implementation and ongoing presence work can be done by the business, its agency or Tocan.

## Contributing

Issues and pull requests are welcome. Please include a public example URL or a reduced HTML fixture when reporting a false positive or false negative.

## License

MIT © 2026 Tocan Tecnologia
