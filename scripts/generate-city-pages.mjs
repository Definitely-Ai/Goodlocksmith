import { renderReviews } from './render-reviews.mjs';
import { servicePages } from '../src/data/servicePages.js';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { cities, phoneLink, phoneNumber, services } from '../src/data/cities.js';
import { businessFacts } from '../src/data/businessFacts.js';
import { cityMarketDetails, securityGuides } from '../src/data/cityMarketDetails.js';
import { cityDomains, getDomainCanonicalUrl } from '../src/data/cityDomains.js';
import {
    getCityCanonicalUrl,
    getCityFaqs,
    getCityMetaDescription,
    getCitySchema,
    getCityTitle,
} from '../src/data/citySeo.js';

const projectRoot = resolve(import.meta.dirname, '..');
const distDirectory = resolve(projectRoot, 'dist');
const outputDirectory = resolve(distDirectory, 'city-pages');

const escapeHtml = (value) => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const renderServiceCards = () => services.map((service) => `
    <article class="service-card">
      <div class="service-icon" aria-hidden="true">${escapeHtml(service.icon)}</div>
      <h3>${escapeHtml(service.name)}</h3>
      <ul>${service.items.map((item) => `<li>✓ ${escapeHtml(item)}</li>`).join('')}</ul>
    </article>`).join('');

const renderFaqs = (city) => getCityFaqs(city).map(({ question, answer }) => `
    <div class="city-faq-item">
      <dt>${escapeHtml(question)}</dt>
      <dd>${escapeHtml(answer)}</dd>
    </div>`).join('');

const renderMarketDetails = (city) => {
    const details = cityMarketDetails[city.slug];
    if (!details) return '';
    return `
      <section class="city-market-details">
        <div class="container city-market-grid">
          <div>
            <h2>Local Locksmith Needs in ${escapeHtml(city.name)}</h2>
            <p>${escapeHtml(details.summary)}</p>
            <h3>Common Reasons Customers Call</h3>
            <ul>${details.requests.map((request) => `<li>✓ ${escapeHtml(request)}</li>`).join('')}</ul>
          </div>
          <figure class="city-owner-proof">
            <img src="/images/Pictrureofownerwithtruck.jpg" alt="Michael Galdine of A Good Locksmith with his mobile locksmith vehicle in North Carolina" loading="lazy" decoding="async" />
            <figcaption>Owner-operated service from licensed locksmith Michael Galdine, ${escapeHtml(businessFacts.licenseNumber)}.</figcaption>
          </figure>
        </div>
      </section>`;
};

const renderHelpfulLinks = (city, standalone = false) => {
    const details = cityMarketDetails[city.slug];
    if (!details) return '';
    const related = details.relatedSlugs
        .map((slug) => cities[slug])
        .filter(Boolean);
    return `
      <section class="city-helpful-links">
        <div class="container city-links-grid">
          <div>
            <h2>Nearby Service Areas</h2>
            <div class="city-link-list">${related.map((relatedCity) => `<a href="${standalone ? 'https://www.goodlocksmith.com' : ''}/${escapeHtml(relatedCity.slug)}">${escapeHtml(relatedCity.name)} locksmith service</a>`).join('')}</div>
          </div>
          <div>
            <h2>Helpful Security Guides</h2>
            <div class="city-link-list">${securityGuides.map((guide) => `<a href="${standalone ? 'https://www.goodlocksmith.com' : ''}${escapeHtml(guide.path)}">${escapeHtml(guide.title)}</a>`).join('')}</div>
          </div>
        </div>
      </section>`;
};

const renderStaticCityContent = (city, standalone = false) => `
  <div class="app">
    ${standalone ? `<header class="domain-header"><div class="container"><a class="domain-brand" href="https://www.goodlocksmith.com/"><img src="/logo.png" width="64" height="64" alt="A Good Locksmith" /><span>A Good Locksmith, LLC<br /><small>${escapeHtml(businessFacts.licenseNumber)}</small></span></a><a class="domain-home" href="https://www.goodlocksmith.com/">Home</a></div></header>` : ''}
    <main class="city-page${standalone ? ' standalone-city-page' : ''}">
      <section class="city-hero">
        <div class="city-hero-bg"></div>
        <div class="container">
          <a class="back-link" href="${standalone ? 'https://www.goodlocksmith.com/' : '/'}">← Back to Home</a>
          <div class="city-badge">${escapeHtml(city.county)}, NC</div>
          <h1><span class="red">${escapeHtml(city.name)}</span> Locksmith — Licensed Mobile Service${city.isHomeBase ? '<span class="home-badge">Home Base</span>' : ''}</h1>
          <p class="city-tagline">${escapeHtml(city.tagline)}</p>
          <p class="city-subtitle">Fast Mobile Service • ${escapeHtml(phoneNumber)}</p>
          <div class="city-cta"><a class="btn btn-primary" href="${phoneLink}">Call Now: ${escapeHtml(phoneNumber)}</a><a class="btn btn-secondary" href="sms:+19844805397">Text Mike</a></div>
        </div>
      </section>

      <section class="city-about">
        <div class="container">
          <div class="about-content">
            <h2>24/7 Mobile Locksmith Service in ${escapeHtml(city.name)}</h2>
            <p>${escapeHtml(city.description)}</p>
            <div class="city-local-details">
              <h3>Local Locksmith Information for ${escapeHtml(city.name)}</h3>
              <p>${escapeHtml(city.localContext)}</p>
              <p>${escapeHtml(city.serviceFocus)}</p>
            </div>
            <div class="why-us">
              <h3>Why ${escapeHtml(city.name)} Residents Trust Us</h3>
              <ul>
                <li>✓ ${escapeHtml(businessFacts.experienceYears)} Years of Experience</li>
                <li>✓ Established in ${escapeHtml(businessFacts.establishedYear)}</li>
                <li>✓ Owner ${escapeHtml(businessFacts.ownerName)}</li>
                <li>✓ Licensed &amp; Insured · ${escapeHtml(businessFacts.licenseNumber)}</li>
                <li>✓ Mobile Service to ${escapeHtml(city.name)}</li>
                <li>✓ Fair &amp; Transparent Pricing</li>
              </ul>
            </div>
            <div class="local-areas">
              <h4>Areas and Routes We Serve Near</h4>
              <div class="landmarks">${city.landmarks.map((landmark) => `<span class="landmark-tag">${escapeHtml(landmark)}</span>`).join('')}</div>
            </div>
          </div>
        </div>
      </section>

      ${renderMarketDetails(city)}

      <section class="city-services">
        <div class="container">
          <h2>Locksmith Services in ${escapeHtml(city.name)}</h2>
          <div class="services-grid">${renderServiceCards()}</div>
        </div>
      </section>

      <section class="city-faq" aria-labelledby="city-faq-title">
        <div class="container">
          <h2 id="city-faq-title">Quick Answers About Locksmith Service in ${escapeHtml(city.name)}</h2>
          <dl class="city-faq-list">${renderFaqs(city)}</dl>
        </div>
      </section>

      <section class="city-helpful-links"><div class="container"><h2>Explore Our Locksmith Services</h2><ul>${servicePages.map(p=>`<li><a href="https://www.goodlocksmith.com/services/${p.slug}">${escapeHtml(p.title)}</a></li>`).join("")}</ul></div></section>
      ${renderHelpfulLinks(city, standalone)}

      ${renderReviews()}
      <section class="city-cta-section">
        <div class="container">
          <div class="cta-content">
            <h2>Need a Locksmith in ${escapeHtml(city.name)}?</h2>
            <p>Call ${escapeHtml(businessFacts.publicName)} to discuss the job location, service needed and current availability.</p>
            <a class="btn btn-primary btn-large" href="${phoneLink}">Call ${escapeHtml(phoneNumber)}</a>
            <a class="btn btn-secondary btn-large" href="sms:+19844805397">Text Mike</a>
          </div>
        </div>
      </section>
    </main>
    ${standalone ? `<footer class="domain-footer"><div class="container"><p>${escapeHtml(businessFacts.legalName)} · ${escapeHtml(businessFacts.licenseNumber)} · Mobile service from Lillington, NC</p><a href="https://www.goodlocksmith.com/">Home — GoodLocksmith.com</a></div></footer>` : ''}
  </div>`;

const replaceRequired = (html, pattern, replacement, label) => {
    if (!pattern.test(html)) throw new Error(`Unable to find ${label} in built index.html`);
    return html.replace(pattern, replacement);
};

export const buildCityHtml = (baseHtml, city, { canonicalUrl = getCityCanonicalUrl(city), standalone = false } = {}) => {
    const title = getCityTitle(city);
    const description = getCityMetaDescription(city);
    const schema = getCitySchema(city, canonicalUrl);
    if (standalone) {
        schema['@graph'].push({
            '@type': 'WebSite', '@id': `${canonicalUrl}#website`, url: canonicalUrl,
            name: `${businessFacts.publicName} — ${city.name}`, publisher: { '@id': 'https://www.goodlocksmith.com/#business' },
        });
        schema['@graph'][0].isPartOf = { '@id': `${canonicalUrl}#website` };
    }
    const encodedSchema = JSON.stringify(schema).replaceAll('<', '\\u003c');

    let html = replaceRequired(
        baseHtml,
        /<title>[\s\S]*?<\/title>/i,
        `<title>${escapeHtml(title)}</title>`,
        'title',
    );
    html = replaceRequired(
        html,
        /<meta\s+name="description"[\s\S]*?>/i,
        `<meta name="description" content="${escapeHtml(description)}" />`,
        'meta description',
    );
    html = replaceRequired(
        html,
        /<link\s+rel="canonical"[\s\S]*?>/i,
        `<link rel="canonical" href="${canonicalUrl}" />`,
        'canonical link',
    );
    html = replaceRequired(
        html,
        /<meta\s+property="og:title"[\s\S]*?>/i,
        `<meta property="og:title" content="${escapeHtml(title)}" />`,
        'Open Graph title',
    );
    html = replaceRequired(
        html,
        /<meta\s+property="og:description"[\s\S]*?>/i,
        `<meta property="og:description" content="${escapeHtml(description)}" />`,
        'Open Graph description',
    );
    html = replaceRequired(
        html,
        /<meta\s+property="og:url"[\s\S]*?>/i,
        `<meta property="og:url" content="${canonicalUrl}" />`,
        'Open Graph URL',
    );
    html = replaceRequired(
        html,
        /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
        `<script id="city-page-schema" type="application/ld+json">${encodedSchema}</script>`,
        'structured data',
    );
    html = replaceRequired(
        html,
        /<div\s+id="root"><\/div>/i,
        `<div id="root">${renderStaticCityContent(city, standalone)}</div>`,
        'application root',
    );

    // The standalone page is complete HTML. Do not boot the primary-site router
    // at /, which would replace this landing page with the main homepage.
    if (standalone) {
        html = html.replace(/<script\b(?=[^>]*type=["']module["'])[^>]*>[\s\S]*?<\/script>/gi, '');
        html = html.replace(/<link\b(?=[^>]*rel=["']modulepreload["'])[^>]*>/gi, '');
    }

    for (const required of [canonicalUrl, title, city.localContext, businessFacts.licenseNumber]) {
        if (!html.includes(required)) throw new Error(`${city.name} output is missing: ${required}`);
    }

    return html;
};

const main = async () => {
    const baseHtml = await readFile(resolve(distDirectory, 'index.html'), 'utf8');
    await mkdir(outputDirectory, { recursive: true });

    await Promise.all(Object.values(cities).map(async (city) => {
        const output = buildCityHtml(baseHtml, city);
        await writeFile(resolve(outputDirectory, `${city.slug}.html`), output, 'utf8');
    }));

    const domainsDirectory = resolve(distDirectory, 'domain-pages');
    await mkdir(domainsDirectory, { recursive: true });
    await Promise.all(Object.entries(cityDomains).map(async ([domain, slug]) => {
        const canonicalUrl = getDomainCanonicalUrl(domain);
        await writeFile(resolve(domainsDirectory, `${slug}.html`), buildCityHtml(baseHtml, cities[slug], { canonicalUrl, standalone: true }), 'utf8');
        await writeFile(resolve(domainsDirectory, `${slug}.robots.txt`), `User-agent: *\nAllow: /\n\nSitemap: ${canonicalUrl}sitemap.xml\n`, 'utf8');
        await writeFile(resolve(domainsDirectory, `${slug}.sitemap.xml`), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${canonicalUrl}</loc></url></urlset>\n`, 'utf8');
    }));

    console.log(`Generated ${Object.keys(cities).length} pre-rendered city pages.`);
    console.log(`Generated ${Object.keys(cityDomains).length} independent domain landings with individual robots.txt and sitemaps.`);
};

if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) {
    await main();
}
