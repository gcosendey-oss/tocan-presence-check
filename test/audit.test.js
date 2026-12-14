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

test('reads Organization data inside @graph without treating it as LocalBusiness', async () => {
  const html = `<!doctype html><html lang="pt-BR"><head>
    <title>Tocan Tecnologia em Palmas</title>
    <meta name="description" content="Empresa em construção em Palmas desenvolvendo inteligência artificial para pequenos negócios locais.">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <script type="application/ld+json">
      {"@context":"https://schema.org","@graph":[
        {"@type":"https://schema.org/Organization","name":"Tocan Tecnologia",
         "sameAs":["https://www.instagram.com/gustavocosendey.ia/","https://github.com/gcosendey-oss/tocan-presence-check"],
         "contactPoint":{"@type":"ContactPoint","telephone":"+55 63 99999-0000","url":"https://wa.me/5563999990000"}},
        {"@type":"FAQPage","mainEntity":[]}
      ]}
    </script></head><body>
    <h1>Inteligência artificial para pequenos negócios</h1>
    <p>Serviços e atendimento para empresas de Palmas, com diagnóstico e pilotos acompanhados para validar cada solução antes da implantação definitiva.</p>
    <a href="https://www.instagram.com/gustavocosendey.ia/">Instagram</a>
    <a href="https://www.instagram.com/gustavocosendey.ia/">Instagram repetido</a>
    </body></html>`;
  const report = await auditUrl('https://tocan.example/', {
    language: 'pt-BR',
    fetchImpl: fakeFetch({ '/': { body: html } })
  });
  const byId = Object.fromEntries(report.checks.map((check) => [check.id, check]));
  assert.equal(byId.localBusinessSchema.status, 'warn');
  assert.equal(byId.localBusinessSchema.evidence, 'Organization');
  assert.equal(byId.sameAs.status, 'pass');
  assert.match(byId.sameAs.evidence, /instagram\.com/);
  assert.equal(byId.phone.status, 'pass');
  assert.equal(byId.whatsapp.status, 'pass');
  assert.equal(byId.profileLinks.status, 'warn');
});

test('retries a transient homepage failure once', async () => {
  let homepageAttempts = 0;
  const report = await auditUrl('https://slow.example/', {
    fetchImpl: async (url) => {
      const parsed = new URL(url);
      if (parsed.pathname === '/') {
        homepageAttempts += 1;
        if (homepageAttempts === 1) throw new Error('temporary network failure');
        return response('<html lang="en"><head><title>Slow Business Website</title></head><body>Services and products.</body></html>', { url: String(url) });
      }
      return response('Not found', { status: 404, url: String(url) });
    }
  });
  assert.equal(homepageAttempts, 2);
  assert.equal(report.homepage.ok, true);
});

test('does not treat question marks alone as a complete FAQ', async () => {
  const report = await auditUrl('https://questions.example/', {
    fetchImpl: fakeFetch({
      '/': { body: '<html lang="en"><head><title>Questions Business</title></head><body>What? Where? When? Services and products for local customers.</body></html>' }
    })
  });
  const faq = report.checks.find((check) => check.id === 'faq');
  assert.equal(faq.status, 'warn');
});
