const LOCAL_BUSINESS_TYPES = new Set([
  'LocalBusiness', 'Store', 'Restaurant', 'CafeOrCoffeeShop', 'Bakery', 'BarOrPub',
  'ClothingStore', 'ConvenienceStore', 'DepartmentStore', 'ElectronicsStore',
  'FurnitureStore', 'GroceryStore', 'HardwareStore', 'HomeGoodsStore', 'JewelryStore',
  'LiquorStore', 'MensClothingStore', 'MobilePhoneStore', 'MovieRentalStore',
  'MusicStore', 'OfficeEquipmentStore', 'OutletStore', 'PawnShop', 'PetStore',
  'ShoeStore', 'SportingGoodsStore', 'TireShop', 'ToyStore', 'WholesaleStore',
  'HealthAndBeautyBusiness', 'BeautySalon', 'DaySpa', 'HairSalon', 'HealthClub',
  'NailSalon', 'TattooParlor', 'MedicalBusiness', 'Dentist', 'Physician',
  'Pharmacy', 'Hospital', 'MedicalClinic', 'Optician', 'VeterinaryCare',
  'AutomotiveBusiness', 'AutoBodyShop', 'AutoDealer', 'AutoPartsStore',
  'AutoRental', 'AutoRepair', 'AutoWash', 'GasStation', 'MotorcycleDealer',
  'ChildCare', 'DryCleaningOrLaundry', 'EmergencyService', 'EmploymentAgency',
  'EntertainmentBusiness', 'ExerciseGym', 'FinancialService', 'FoodEstablishment',
  'GovernmentOffice', 'HomeAndConstructionBusiness', 'InternetCafe', 'LegalService',
  'Library', 'LodgingBusiness', 'Hotel', 'Motel', 'Hostel', 'ProfessionalService',
  'RealEstateAgent', 'RecyclingCenter', 'SelfStorage', 'ShoppingCenter',
  'SportsActivityLocation', 'TravelAgency'
]);

const TEXT = {
  en: {
    categories: {
      identity: 'Identity',
      contact: 'Contact',
      local: 'Local information',
      aiContent: 'Content for AI assistants',
      discoverability: 'Discoverability'
    },
    checks: {
      title: ['Clear page title', 'Add a descriptive title with the business name and what it does.'],
      description: ['Meta description', 'Add a concise meta description with the business, location and main offer.'],
      language: ['Page language', 'Set the html lang attribute to the language used on the page.'],
      canonical: ['Canonical URL', 'Add a canonical link so search and AI systems know the preferred URL.'],
      openGraph: ['Social sharing metadata', 'Add Open Graph title, description and image tags.'],
      phone: ['Clickable phone number', 'Add a tel: link with the business phone number.'],
      whatsapp: ['WhatsApp contact link', 'Add an official WhatsApp link if the business accepts messages there.'],
      address: ['Visible street address', 'Show the full address in visible text, preferably inside an address element.'],
      profileLinks: ['Map or official profile links', 'Link to the official Google Maps, Instagram or other business profiles.'],
      localBusinessSchema: ['LocalBusiness structured data', 'Add valid LocalBusiness JSON-LD, or a more specific subtype.'],
      schemaAddress: ['Address in structured data', 'Add PostalAddress data to the LocalBusiness JSON-LD.'],
      geo: ['Geographic coordinates', 'Add geo latitude and longitude to the structured data.'],
      openingHours: ['Opening hours', 'Publish opening hours in visible text and openingHoursSpecification.'],
      faq: ['Questions and answers', 'Add a visible FAQ answering price, location, hours and how to buy or book.'],
      services: ['Services or offer described', 'Explain the main services, products, service area and who they are for.'],
      sameAs: ['Official profiles in structured data', 'Add sameAs links to official profiles in the JSON-LD.'],
      robots: ['robots.txt available', 'Publish a robots.txt that does not block the public business pages.'],
      sitemap: ['XML sitemap available', 'Publish a sitemap.xml and reference it from robots.txt.'],
      llms: ['llms.txt available', 'Publish an llms.txt summary with the business facts and key links.'],
      viewport: ['Mobile viewport', 'Add a responsive viewport meta tag.'],
      https: ['HTTPS', 'Serve the website over HTTPS and redirect HTTP to it.']
    },
    evidence: {
      missing: 'Not found',
      found: 'Found',
      invalidJsonLd: 'JSON-LD found, but it could not be parsed',
      homepageFailed: 'Homepage could not be fetched'
    }
  },
  'pt-BR': {
    categories: {
      identity: 'Identidade',
      contact: 'Contato',
      local: 'Informações locais',
      aiContent: 'Conteúdo para assistentes de IA',
      discoverability: 'Descoberta'
    },
    checks: {
      title: ['Título claro da página', 'Adicione um título descritivo com o nome da empresa e o que ela faz.'],
      description: ['Meta descrição', 'Adicione uma descrição curta com empresa, localização e oferta principal.'],
      language: ['Idioma da página', 'Defina o atributo lang do html com o idioma usado na página.'],
      canonical: ['URL canônica', 'Adicione um link canonical para indicar a URL preferida.'],
      openGraph: ['Metadados de compartilhamento', 'Adicione título, descrição e imagem Open Graph.'],
      phone: ['Telefone clicável', 'Adicione um link tel: com o telefone da empresa.'],
      whatsapp: ['Link de contato no WhatsApp', 'Adicione o link oficial do WhatsApp se a empresa atende por lá.'],
      address: ['Endereço visível', 'Mostre o endereço completo em texto visível, de preferência em um elemento address.'],
      profileLinks: ['Links de mapa ou perfis oficiais', 'Vincule Google Maps, Instagram e outros perfis oficiais da empresa.'],
      localBusinessSchema: ['Dados estruturados LocalBusiness', 'Adicione JSON-LD válido de LocalBusiness ou de um subtipo mais específico.'],
      schemaAddress: ['Endereço nos dados estruturados', 'Adicione PostalAddress ao JSON-LD da empresa.'],
      geo: ['Coordenadas geográficas', 'Adicione latitude e longitude aos dados estruturados.'],
      openingHours: ['Horários de funcionamento', 'Publique os horários em texto visível e em openingHoursSpecification.'],
      faq: ['Perguntas e respostas', 'Adicione um FAQ visível sobre preço, localização, horários e como comprar ou agendar.'],
      services: ['Serviços ou oferta descritos', 'Explique serviços, produtos, área atendida e para quem são.'],
      sameAs: ['Perfis oficiais nos dados estruturados', 'Adicione links sameAs para os perfis oficiais no JSON-LD.'],
      robots: ['robots.txt disponível', 'Publique um robots.txt que não bloqueie as páginas públicas da empresa.'],
      sitemap: ['Sitemap XML disponível', 'Publique um sitemap.xml e referencie-o no robots.txt.'],
      llms: ['llms.txt disponível', 'Publique um resumo llms.txt com os fatos e links principais da empresa.'],
      viewport: ['Viewport para celular', 'Adicione a meta viewport responsiva.'],
      https: ['HTTPS', 'Sirva o site por HTTPS e redirecione o HTTP para ele.']
    },
    evidence: {
      missing: 'Não encontrado',
      found: 'Encontrado',
      invalidJsonLd: 'JSON-LD encontrado, mas não pôde ser interpretado',
      homepageFailed: 'Não foi possível acessar a página inicial'
    }
  }
};

function normalizeLanguage(language = 'en') {
  return String(language).toLowerCase().startsWith('pt') ? 'pt-BR' : 'en';
}

export function normalizeUrl(input) {
  const value = String(input || '').trim();
  if (!value) throw new Error('A website URL is required.');
  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(value) ? value : `https://${value}`;
  const url = new URL(withScheme);
  if (!['http:', 'https:'].includes(url.protocol)) {
    throw new Error('Only http:// and https:// URLs are supported.');
  }
  return url;
}

async function fetchOnce(url, { fetchImpl, timeoutMs }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchImpl(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        accept: 'text/html,application/xhtml+xml,text/plain,application/xml;q=0.9,*/*;q=0.8',
        'user-agent': 'TocanPresenceCheck/0.1.1 (+https://github.com/gcosendey-oss/tocan-presence-check)'
      }
    });
    const text = (await response.text()).slice(0, 2_000_000);
    return {
      ok: response.ok,
      status: response.status,
      text,
      finalUrl: response.url || String(url),
      error: null
    };
  } catch (error) {
    return {
      ok: false,
      status: 0,
      text: '',
      finalUrl: String(url),
      error: error?.name === 'AbortError' ? 'timeout' : String(error?.message || error)
    };
  } finally {
    clearTimeout(timer);
  }
}

async function fetchResource(url, options) {
  let result = await fetchOnce(url, options);
  const retryable = !result.ok && (result.status === 0 || result.status === 408 || result.status === 425 || result.status === 429 || result.status >= 500);
  if (retryable) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    result = await fetchOnce(url, options);
  }
  return result;
}

function decodeEntities(value = '') {
  return String(value)
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTags(html = '') {
  return decodeEntities(
    String(html)
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  );
}

function attr(tag, name) {
  const match = String(tag).match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return decodeEntities(match?.[1] || match?.[2] || match?.[3] || '');
}

function tags(html, name) {
  return [...String(html).matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map((match) => match[0]);
}

function metaContent(html, key) {
  for (const tag of tags(html, 'meta')) {
    const name = (attr(tag, 'name') || attr(tag, 'property')).toLowerCase();
    if (name === key.toLowerCase()) return attr(tag, 'content');
  }
  return '';
}

function flattenJsonLd(value, output = []) {
  if (Array.isArray(value)) {
    for (const item of value) flattenJsonLd(item, output);
  } else if (value && typeof value === 'object') {
    output.push(value);
    if (value['@graph']) flattenJsonLd(value['@graph'], output);
  }
  return output;
}

function parseJsonLd(html) {
  const blocks = [...String(html).matchAll(/<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const objects = [];
  let invalid = false;
  for (const block of blocks) {
    try {
      const raw = block[1].trim();
      try {
        flattenJsonLd(JSON.parse(raw), objects);
      } catch {
        flattenJsonLd(JSON.parse(decodeEntities(raw)), objects);
      }
    } catch {
      invalid = true;
    }
  }
  return { objects, invalid, count: blocks.length };
}

function typesOf(object) {
  const type = object?.['@type'];
  return (Array.isArray(type) ? type : [type])
    .filter(Boolean)
    .map((value) => String(value).replace(/^https?:\/\/schema\.org\//i, ''));
}

function hasValue(value) {
  if (Array.isArray(value)) return value.some(hasValue);
  if (value && typeof value === 'object') return Object.values(value).some(hasValue);
  return value !== undefined && value !== null && String(value).trim() !== '';
}

function truncate(value, max = 140) {
  const text = decodeEntities(value);
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

export async function auditUrl(input, options = {}) {
  const language = normalizeLanguage(options.language);
  const copy = TEXT[language];
  const fetchImpl = options.fetchImpl || globalThis.fetch;
  const timeoutMs = options.timeoutMs || 15_000;
  const requestedUrl = normalizeUrl(input);
  const origin = requestedUrl.origin;

  const homepage = await fetchResource(requestedUrl, { fetchImpl, timeoutMs });
  const [robots, llms] = await Promise.all([
    fetchResource(new URL('/robots.txt', origin), { fetchImpl, timeoutMs }),
    fetchResource(new URL('/llms.txt', origin), { fetchImpl, timeoutMs })
  ]);

  const sitemapFromRobots = robots.text.match(/^\s*sitemap:\s*(\S+)/im)?.[1];
  let sitemapUrl;
  try {
    sitemapUrl = sitemapFromRobots ? new URL(sitemapFromRobots, origin) : new URL('/sitemap.xml', origin);
  } catch {
    sitemapUrl = new URL('/sitemap.xml', origin);
  }
  const sitemap = await fetchResource(sitemapUrl, { fetchImpl, timeoutMs });

  const html = homepage.text || '';
  const finalUrl = homepage.finalUrl || String(requestedUrl);
  const visibleText = stripTags(html);
  const title = decodeEntities(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '');
  const description = metaContent(html, 'description');
  const lang = attr(html.match(/<html\b[^>]*>/i)?.[0] || '', 'lang');
  const canonicalTag = tags(html, 'link').find((tag) => /\bcanonical\b/i.test(attr(tag, 'rel')));
  const canonical = canonicalTag ? attr(canonicalTag, 'href') : '';
  const ogTitle = metaContent(html, 'og:title');
  const ogDescription = metaContent(html, 'og:description');
  const ogImage = metaContent(html, 'og:image');
  const viewport = metaContent(html, 'viewport');

  const links = tags(html, 'a').map((tag) => attr(tag, 'href')).filter(Boolean);
  const absoluteLinks = links.map((href) => {
    try { return new URL(href, finalUrl).href; } catch { return href; }
  });
  const hasPhone = links.some((href) => /^tel:/i.test(href)) ||
    /(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{2,3}\)?[\s.-]?)?\d{4,5}[\s.-]\d{4}\b/.test(visibleText);
  const hasWhatsApp = absoluteLinks.some((href) => /(?:wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)/i.test(href));
  const addressElement = decodeEntities(html.match(/<address\b[^>]*>([\s\S]*?)<\/address>/i)?.[1]?.replace(/<[^>]+>/g, ' ') || '');
  const addressPattern = /\b(?:rua|avenida|av\.|alameda|rodovia|estrada|street|st\.|avenue|ave\.|road|rd\.)\b[^.]{3,100}\b\d{1,6}\b/i;
  const hasAddress = Boolean(addressElement) || addressPattern.test(visibleText);
  const profilePattern = /(?:google\.[^/]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps|instagram\.com|facebook\.com|linkedin\.com|youtube\.com|tiktok\.com)/i;
  const profileLinks = [...new Set(absoluteLinks.filter((href) => profilePattern.test(href)))];

  const jsonLd = parseJsonLd(html);
  const localBusiness = jsonLd.objects.find((object) => typesOf(object).some((type) => LOCAL_BUSINESS_TYPES.has(type)));
  const organization = jsonLd.objects.find((object) => typesOf(object).includes('Organization'));
  const businessEntity = localBusiness || organization;
  const contactPoints = [businessEntity?.contactPoint].flat().filter(Boolean);
  const schemaPhone = businessEntity?.telephone || contactPoints.find((point) => point?.telephone)?.telephone;
  const schemaContactUrls = contactPoints.map((point) => point?.url).filter(Boolean);
  const schemaAddress = businessEntity?.address;
  const hasSchemaAddress = hasValue(schemaAddress?.streetAddress || schemaAddress?.addressLocality || schemaAddress);
  const geo = businessEntity?.geo;
  const hasGeo = hasValue(geo?.latitude) && hasValue(geo?.longitude);
  const schemaHours = businessEntity?.openingHoursSpecification || businessEntity?.openingHours;
  const hoursPattern = /\b(?:segunda|terça|quarta|quinta|sexta|sábado|domingo|monday|tuesday|wednesday|thursday|friday|saturday|sunday|horário|hours|open|aberto)\b[^.]{0,80}\b\d{1,2}(?::|h)\d{0,2}\b/i;
  const hasHours = hasValue(schemaHours) || hoursPattern.test(visibleText);
  const hasFaqSchema = jsonLd.objects.some((object) => typesOf(object).includes('FAQPage'));
  const questionCount = (visibleText.match(/\?/g) || []).length;
  const hasFaqHeading = /\b(?:faq|perguntas frequentes|frequently asked questions)\b/i.test(visibleText);
  const hasFaq = hasFaqSchema || hasFaqHeading;
  const serviceWords = visibleText.match(/\b(?:serviços|servicos|services|produtos|products|atendimento|agende|book|buy|comprar|delivery|entrega|orçamento|orcamento|quote)\b/gi) || [];
  const hasServices = visibleText.length >= 500 && serviceWords.length >= 2;
  const sameAs = businessEntity?.sameAs || jsonLd.objects.find((object) => hasValue(object?.sameAs))?.sameAs;
  const hasSameAs = hasValue(sameAs);
  const hasPhoneSignal = hasPhone || hasValue(schemaPhone);
  const whatsappLink = absoluteLinks.find((href) => /(?:wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)/i.test(href)) || schemaContactUrls.find((href) => /(?:wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)/i.test(href));
  const hasWhatsAppSignal = hasWhatsApp || Boolean(whatsappLink);
  const robotsBlocksAll = /^\s*user-agent:\s*\*\s*$[\s\S]*?^\s*disallow:\s*\/\s*$/im.test(robots.text);
  const hasRobots = robots.ok && robots.text.trim().length > 0 && !robotsBlocksAll;
  const hasSitemap = sitemap.ok && /<(?:urlset|sitemapindex)\b/i.test(sitemap.text);
  const hasLlms = llms.ok && llms.text.trim().length >= 40;
  const isHttps = new URL(finalUrl).protocol === 'https:';

  const definitions = [
    ['identity', 'title', 5, title.length >= 10 ? 'pass' : title ? 'warn' : 'fail', title],
    ['identity', 'description', 5, description.length >= 50 ? 'pass' : description ? 'warn' : 'fail', description],
    ['identity', 'language', 3, lang ? 'pass' : 'fail', lang],
    ['identity', 'canonical', 3, canonical ? 'pass' : 'fail', canonical],
    ['identity', 'openGraph', 4, ogTitle && ogDescription && ogImage ? 'pass' : (ogTitle || ogDescription || ogImage) ? 'warn' : 'fail', [ogTitle, ogDescription, ogImage].filter(Boolean).join(' | ')],
    ['contact', 'phone', 5, hasPhoneSignal ? 'pass' : 'fail', hasPhoneSignal ? copy.evidence.found : ''],
    ['contact', 'whatsapp', 5, hasWhatsAppSignal ? 'pass' : 'fail', whatsappLink || ''],
    ['contact', 'address', 5, hasAddress ? 'pass' : 'fail', addressElement || (hasAddress ? copy.evidence.found : '')],
    ['contact', 'profileLinks', 5, profileLinks.length >= 2 ? 'pass' : profileLinks.length === 1 ? 'warn' : 'fail', profileLinks.slice(0, 3).join(' | ')],
    ['local', 'localBusinessSchema', 8, localBusiness ? 'pass' : jsonLd.count ? 'warn' : 'fail', localBusiness ? typesOf(localBusiness).join(', ') : organization ? 'Organization' : jsonLd.invalid ? copy.evidence.invalidJsonLd : ''],
    ['local', 'schemaAddress', 4, hasSchemaAddress ? 'pass' : 'fail', hasSchemaAddress ? copy.evidence.found : ''],
    ['local', 'geo', 3, hasGeo ? 'pass' : 'fail', hasGeo ? `${geo.latitude}, ${geo.longitude}` : ''],
    ['local', 'openingHours', 5, hasHours ? 'pass' : 'fail', hasValue(schemaHours) ? copy.evidence.found : hasHours ? copy.evidence.found : ''],
    ['aiContent', 'faq', 5, hasFaq ? 'pass' : questionCount >= 3 ? 'warn' : 'fail', hasFaqSchema ? 'FAQPage' : hasFaq ? copy.evidence.found : questionCount >= 3 ? `${questionCount} ?` : ''],
    ['aiContent', 'services', 5, hasServices ? 'pass' : visibleText.length >= 250 ? 'warn' : 'fail', `${visibleText.length} chars`],
    ['aiContent', 'sameAs', 5, hasSameAs ? 'pass' : profileLinks.length ? 'warn' : 'fail', Array.isArray(sameAs) ? sameAs.slice(0, 3).join(' | ') : sameAs || ''],
    ['discoverability', 'robots', 5, hasRobots ? 'pass' : robots.ok ? 'warn' : 'fail', robots.ok ? `HTTP ${robots.status}` : robots.error || `HTTP ${robots.status}`],
    ['discoverability', 'sitemap', 5, hasSitemap ? 'pass' : sitemap.ok ? 'warn' : 'fail', String(sitemapUrl)],
    ['discoverability', 'llms', 5, hasLlms ? 'pass' : llms.ok ? 'warn' : 'fail', llms.ok ? `HTTP ${llms.status}` : llms.error || `HTTP ${llms.status}`],
    ['discoverability', 'viewport', 5, viewport ? 'pass' : 'fail', viewport],
    ['discoverability', 'https', 5, isHttps ? 'pass' : 'fail', finalUrl]
  ];

  const checks = definitions.map(([category, id, points, status, evidence]) => {
    const earned = status === 'pass' ? points : status === 'warn' ? points / 2 : 0;
    const [label, recommendation] = copy.checks[id];
    return {
      id,
      category,
      categoryLabel: copy.categories[category],
      label,
      status,
      points,
      earned,
      evidence: truncate(evidence || copy.evidence.missing),
      recommendation: status === 'pass' ? '' : recommendation
    };
  });

  const score = homepage.ok ? Math.round(checks.reduce((sum, check) => sum + check.earned, 0)) : 0;
  const grade = score >= 85 ? 'A' : score >= 70 ? 'B' : score >= 55 ? 'C' : score >= 40 ? 'D' : 'E';

  return {
    tool: 'tocan-presence-check',
    version: '0.1.1',
    language,
    requestedUrl: String(requestedUrl),
    finalUrl,
    fetchedAt: new Date().toISOString(),
    homepage: {
      ok: homepage.ok,
      status: homepage.status,
      error: homepage.error,
      title,
      description
    },
    score,
    grade,
    checks,
    summary: {
      passed: checks.filter((check) => check.status === 'pass').length,
      warnings: checks.filter((check) => check.status === 'warn').length,
      failed: checks.filter((check) => check.status === 'fail').length,
      total: checks.length
    }
  };
}
