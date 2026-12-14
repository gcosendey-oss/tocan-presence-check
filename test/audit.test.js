import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { auditUrl, normalizeUrl } from '../src/audit.js';
import { toHtml, toMarkdown } from '../src/report.js';

const goodHtml = await readFile(new URL('../examples/good-local-business.html', import.meta.url), 'utf8');

function response(body, { status = 200, url = 'https://padaria.example/' } = {}) {
  return {
    ok: status >= 200 && status < 300,
    status,
    url,
    async text() { return body; }
  };
}

function fakeFetch(routes) {
  return async (url) => {
    const parsed = new URL(url);
    const route = routes[parsed.pathname];
    if (!route) return response('Not found', { status: 404, url: String(url) });
    return response(route.body, { status: route.status || 200, url: String(url) });
  };
}

test('normalizes a bare domain to HTTPS', () => {
  assert.equal(String(normalizeUrl('example.com')), 'https://example.com/');
});

test('scores a complete local business website highly', async () => {
  const report = await auditUrl('https://padaria.example/', {
    language: 'pt-BR',
    fetchImpl: fakeFetch({
      '/': { body: goodHtml },
      '/robots.txt': { body: 'User-agent: *\nAllow: /\nSitemap: https://padaria.example/sitemap.xml\n' },
      '/sitemap.xml': { body: '<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>' },
      '/llms.txt': { body: '# Padaria Horizonte\n\nPadaria artesanal em Palmas. Endereço, horários, telefone e encomendas estão na página inicial.' }
    })
  });

  assert.equal(report.score, 100);
  assert.equal(report.grade, 'A');
  assert.equal(report.summary.failed, 0);
  assert.match(toMarkdown(report), /Nota: 100\/100/);
  assert.match(toHtml(report), /100<small>\/100/);
});

test('scores an empty website poorly and lists fixes', async () => {
  const report = await auditUrl('https://empty.example/', {
    fetchImpl: fakeFetch({
      '/': { body: '<html><head><title>Hi</title></head><body>Hello</body></html>' }
    })
  });

  assert.ok(report.score < 25);
  assert.ok(report.summary.failed >= 15);
  assert.match(toMarkdown(report), /Priority fixes/);
});

test('escapes report evidence in HTML', async () => {
  const report = await auditUrl('https://unsafe.example/', {
    fetchImpl: fakeFetch({
      '/': { body: '<html lang="en"><head><title>&lt;script&gt;alert(1)&lt;/script&gt; Business</title></head><body>Services and products for customers.</body></html>' }
    })
  });
  const html = toHtml(report);
  assert.doesNotMatch(html, /<script>alert\(1\)<\/script> Business/);
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt; Business/);
});

test('returns a zero score when the homepage cannot be fetched', async () => {
  const report = await auditUrl('https://offline.example/', {
    fetchImpl: async () => { throw new Error('network unavailable'); }
  });
  assert.equal(report.homepage.ok, false);
  assert.equal(report.score, 0);
});
