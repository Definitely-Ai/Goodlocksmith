import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {servicePages} from '../src/data/servicePages.js';
import {businessFacts as b} from '../src/data/businessFacts.js';
import {renderReviews} from './render-reviews.mjs';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const base=await readFile('dist/index.html','utf8');
await mkdir('dist/service-pages',{recursive:true});
for(const p of servicePages){
 const url='https://www.goodlocksmith.com/services/'+p.slug;
 const title=p.title+' | Lillington NC | A Good Locksmith';
 const desc=p.subtitle+' in Lillington and surrounding NC communities. Call '+b.phoneNumber+'.';
 const schema={'@context':'https://schema.org','@type':'WebPage',url,name:title,description:desc,about:{'@id':'https://www.goodlocksmith.com/#business'}};
 const body=`<div class="app"><main class="city-page"><section class="city-hero"><div class="container"><a href="/">A Good Locksmith — Home</a><h1>${esc(p.title)} in Lillington, NC</h1><p>${esc(p.subtitle)}</p><p>${esc(b.licenseNumber)} · ${esc(b.experienceYears)} years of experience</p><a class="btn btn-primary" href="${b.phoneLink}">Call ${esc(b.phoneNumber)}</a> <a class="btn btn-secondary" href="sms:+19844805397">Text Mike</a></div></section><section class="city-about"><div class="container"><h2>How we can help</h2><p>${esc(p.description)}</p><ul>${p.items.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul><h2>Frequently asked questions</h2><h3>${esc(p.question)}</h3><p>${esc(p.answer)}</p><h3>Where do you provide service?</h3><p>Mobile service from Lillington, NC, subject to location and availability.</p><p><a href="/blog/${p.blog}">Read our related security guide</a></p><h2>Local service areas</h2><p>${['Lillington','Angier','Dunn','Coats','Erwin','Fuquay-Varina','Sanford'].map(x=>'<a href="/'+x+'">'+x+'</a>').join(' · ')}</p><h2>Explore other locksmith services</h2><ul>${servicePages.filter(x=>x.slug!==p.slug).map(x=>'<li><a href="/services/'+x.slug+'">'+esc(x.title)+'</a></li>').join('')}</ul></div></section>${renderReviews()}<section class="city-cta-section"><div class="container"><h2>Speak directly with Mike</h2><a class="btn btn-primary" href="${b.phoneLink}">Call ${esc(b.phoneNumber)}</a></div></section></main></div>`;
 let html=base.replace(/<title>[\s\S]*?<\/title>/i,'<title>'+esc(title)+'</title>').replace(/<meta\s+name="description"[\s\S]*?>/i,'<meta name="description" content="'+esc(desc)+'">').replace(/<link\s+rel="canonical"[\s\S]*?>/i,'<link rel="canonical" href="'+url+'">').replace(/<meta\s+property="og:title"[\s\S]*?>/i,'<meta property="og:title" content="'+esc(title)+'">').replace(/<meta\s+property="og:description"[\s\S]*?>/i,'<meta property="og:description" content="'+esc(desc)+'">').replace(/<meta\s+property="og:url"[\s\S]*?>/i,'<meta property="og:url" content="'+url+'">').replace('</head>','<script type="application/ld+json">'+JSON.stringify(schema)+'</script></head>').replace(/<div\s+id="root"><\/div>/i,()=>'<div id="root">'+body+'</div>').replace(/<script\b(?=[^>]*type=["']module["'])[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<link\b(?=[^>]*rel=["']modulepreload["'])[^>]*>/gi,'');
 if(!html.includes(body))throw Error('Missing service body '+p.slug);
 await writeFile('dist/service-pages/'+p.slug+'.html',html);
}
