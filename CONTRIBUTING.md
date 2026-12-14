# Contributing

Thanks for helping local businesses become easier for people and AI assistants to understand.

## Before opening an issue

- For a false positive or false negative, include a public URL or a reduced HTML fixture.
- Remove private customer data, tokens and internal URLs from examples.
- Explain what the business page shows and what the checker reported.

## Pull requests

1. Keep the checker zero-dependency unless there is a strong reason to add one.
2. Add or update tests for every scoring change.
3. Keep English and Brazilian Portuguese messages in sync.
4. Do not add scraping of Google Maps or AI assistants.
5. Run `npm test` and `npm run check` before submitting.
