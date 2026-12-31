import { standing, collections, memberships, collectionPage } from './collections.mjs'
import { kitBuilder, kitDirectory } from './sharing.mjs'
import { firstSeen, overview, readmeTop, summary, policy, feeds } from './overview.mjs'
import { profiles, makeDirectory, owner, linkCategories } from './profiles.mjs'
import { availability, feature, highlights, updateDetails } from './rackvector.mjs'
import { rotate, boundary } from './season.mjs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { marked } from 'marked'

const source = await readFile('README.md', 'utf8')
const now = Date.now()
const publish = process.argv.includes('--rotate')
const state = await availability(now, publish, source)
console.log('RackVector Starter:', state)
const rotated = linkCategories(rotate(feature(source, state), now))
async function documentSource(path) {
  const original = await readFile(path, 'utf8')
  const updated = updateDetails(original, state)
  if (publish && original !== updated) await writeFile(path, updated)
  return updated
}
const [intro, ...sections] = rotated.split(/^## /m)
const entries = profiles(sections)
const brandDirectory = await makeDirectory(entries, publish)
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const slug = name => name.toLowerCase().replaceAll('&', '').replaceAll(' ', '-')
const ids = new Set()
let seasonal = 0
let position = 0
const items = []
const categories = []
const records = []
const added = firstSeen()
const plain = text => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*|`/g,'')

function inline(cell) {
  marked.walkTokens(cell.tokens, token => {
    if (['html', 'image'].includes(token.type)) throw Error('Use plain Markdown in deal cells')
    if (token.type === 'link' && !/^https:\/\//.test(token.href)) throw Error(token.href)
  })
  return marked.parseInline(cell.text)
}

const directory = sections.map(section => {
  const name = section.split('\n')[0]
  const table = marked.lexer(section).find(token => token.type === 'table')
  if (!table) {
    if (name === 'Submit a deal') return ''
    throw Error('Missing table in ' + name)
  }
  const id = slug(name)
  if (id === 'expired-offers') return '<p><a href="https://github.com/DealAtlas/awesome-new-year#expired-offers">Browse expired offers on GitHub ↗</a></p>'
  const standard = id!=='upcoming' && !standing.has(name)
  if (standard) seasonal += table.rows.length
  categories.push(`<option value="${escape(id)}">${escape(name)} (${table.rows.length})</option>`)
  const rows = table.rows.map(cells => {
    const product = cells[0].tokens[0]
    if (product?.type !== 'link' || cells.some(cell => !cell.text)) throw Error(cells[0].text)
    const key = slug(product.text).replace(/[^a-z0-9-]/g, '')
    if (!key || ids.has(key)) throw Error('Duplicate or invalid product ' + key)
    ids.add(key)
    items.push({ '@type': 'ListItem', position: ++position, name: product.text, url: product.href })
    const values = cells.map(c => plain(c.text))
    const checked = inline(cells.pop())
    const [title, offer, terms, deadline] = cells.map(inline)
    const window = id === 'upcoming' ? cells[2].text.split(' to ') : []
    const start = window.length ? boundary(window[0], true) : 0
    const end = deadline || window.length ? boundary(window[1] || cells[3].text) : 0
    const date = window.length ? terms : deadline && 'Ends ' + deadline
    const record = {
      id: key, name: product.text, source: product.href, brand: owner(product.text).slug,
      category: name, categoryId: id, price: values[1], terms: window.length ? '' : values[2],
      deadline: window[1] || (deadline ? values[3] : null), checked: values.at(-1),
      checkedAt: Date.parse((values.at(-1).match(/[A-Z][a-z]{2} \d{1,2}, \d{4}/)?.[0] || '') + ' UTC'),
      status: standard ? 'seasonal' : window.length ? 'upcoming' : 'ongoing',
      added: added.get(product.text) || 0, start, end
    }
    record.collections = memberships(record, now)
    records.push(record)
    return `<article data-brand="${record.brand}" data-collections="${record.collections.join(' ')}" data-specs="${escape(values[0].split(' · ').slice(1).join(' · ') || name)}" data-kind="${record.status}" data-added="${record.added}" id="${key}" data-start="${start}" data-end="${end}">
      <div class="product">${title.replace(' · ', '<br>')}<br><a class="brandlink" href="deals/${owner(product.text).slug}/">View details →</a>
      <div class="actions" hidden><button class="save" aria-pressed="false">☆ Save</button><button class="compare" aria-pressed="false">+ Compare</button></div></div>
      <div class="price">${offer}</div>
      <div class="terms">${id === 'upcoming' ? '' : terms}</div>
      <div class="date">${date || 'Ongoing'}<br><small>${checked}</small></div>
      <button class="copy" aria-label="Copy link to ${escape(product.text)}" title="Copy link">⧉</button>
    </article>`
  })
  return `<section data-category="${escape(id)}"><h2>${escape(name)}</h2>${rows.join('\n')}</section>`
}).join('\n')
const view = overview(records, now)
if (view.active.length !== seasonal) throw Error('Incorrect seasonal count')
const readme = readmeTop(intro, records, entries, view, sections.some(s => s.startsWith('Expired offers\n')))
  + sections.map(section => '## ' + section).join('')
const picks = view.picks.length ? `<aside class="picks"><h2>Editor’s picks</h2><div>${view.picks.map(p =>
  `<a data-end="${p.end}" href="deals/${p.brand}/"><strong>${escape(p.name)}</strong><b>${escape(p.price)}</b><span>${escape(p.goal)}</span></a>`).join('')}</div></aside>` : ''

const repo = process.env.GITHUB_REPOSITORY || 'DealAtlas/awesome-new-year'
const base = (process.env.PAGE_URL || 'https://dealatlas.github.io/awesome-new-year/').replace(/\/+$/, '') + '/'
const title = 'New Year Deals 2027 | Software, AI and VPS Sales | DealAtlas'
const schema = JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList',
  name: title, itemListElement: items }).replaceAll('<', '\\u003c')
const brandMark = await readFile('brand/dealatlas.svg', 'utf8')
const css = await readFile('site/style.css', 'utf8')
const pricing = (await readFile('site/pricing.mjs','utf8')).replaceAll('export function ', 'function ')
const script = [pricing, await readFile('site/filter.js','utf8'), await readFile('site/stack.js','utf8')].join('\n')
const stackPanel = await readFile('site/stack.html','utf8')
await mkdir('dist', { recursive: true })
const guides = [
  { slug: 'vps-deals', label: 'VPS annual costs' },
  { slug: 'lifetime-software', label: 'Lifetime vs annual' },
  { slug: 'team-software', label: 'Team budgets' }
]
const shortcuts = (back = '') => `<nav aria-label="Deal shortcuts" class="quick-links">
<a href="${back}#trending"><span aria-hidden="true">🔥</span>Trending Deals</a>
<a href="${back}#type=free"><span aria-hidden="true">🎁</span>Free Deals</a>
<a href="${back}#type=soon"><span aria-hidden="true">⚡</span>Ending Soon</a>
<a class="submit-deal" href="https://github.com/${escape(repo)}/issues/new?template=deal.yml"><span aria-hidden="true">＋</span>Submit a Deal</a>
</nav>`
// Public Web Analytics site ID. Skip local previews and forks.
const analytics = process.env.GITHUB_ACTIONS === 'true' &&
  process.env.GITHUB_REPOSITORY?.toLowerCase() === 'dealatlas/awesome-new-year' &&
  new URL(base).hostname === 'dealatlas.github.io'
  ? `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"ca0177ee5f5b4249a61a9883a56895f1"}'></script>`
  : ''
const shelves=collections.map(c=>({...c,count:records.filter(r=>r.collections.includes(c.slug)).length})).filter(c=>c.count)
const layout = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<link rel="icon" type="image/svg+xml" href="${escape(base)}dealatlas.svg">
<link rel="apple-touch-icon" href="${escape(base)}avatar.png">
<meta name="google-site-verification" content="VzILJymI7P5JiiFO3XYhMuL94gh35xcSUf-L8z1qBkg">
<link rel="alternate" type="application/rss+xml" title="DealAtlas New Year Deals" href="${escape(base)}feed.xml">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${escape(summary)}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${escape(summary)}">
<meta property="og:image" content="${escape(base)}dealatlas-2027.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="DealAtlas New Year Deals 2027">
<meta name="twitter:card" content="summary_large_image">
<meta property="og:type" content="website">
${base ? `<link rel="canonical" href="${escape(base)}"><meta property="og:url" content="${escape(base)}">` : ''}
<script type="application/ld+json">${schema}</script>
<style>${css}</style>
</head>
<body>
<header class="masthead">
<a class="brand-home" aria-label="DealAtlas home" href="${escape(base)}index.html">${brandMark}DealAtlas</a>
${shortcuts()}
<a class="star-repo" href="https://github.com/${escape(repo)}" target="_blank" rel="noopener"><span aria-hidden="true">⭐</span>Star on GitHub</a>
</header>
<main>
<h1>New Year Deals <em>2027</em></h1>
<p>${escape(summary)}</p>
<nav><a href="deals/">Browse ${entries.length} brands →</a>${guides.map(g => `<a href="2027/${g.slug}/index.html">${g.label}</a>`).join('')}</nav>
<nav class="browse-groups" aria-label="Deal guides">${shelves.slice(0,6).map(c=>`<a href="collections/${c.slug}/">${escape(c.title)} <small>${c.count}</small></a>`).join('')}<a href="collections/">All collections →</a></nav>
${stackPanel}
<div class="tools" hidden>
<input type="search" aria-label="Search deals" placeholder="Search products, codes or keywords">
<select aria-label="Category"><option value="">All categories</option>${categories.join('')}</select>
<select id="when" aria-label="Offer type">
<option value="">All offers</option><option value="free">Free deals</option><option value="recent">Added in the last 7 days</option><option value="soon">Ending in 72 hours</option>
<option value="under10">Under $10 upfront</option><option value="lifetime">Lifetime deals</option><option value="student">GitHub Student Deals</option><option value="nocard">No credit card required</option>
<option value="once">One-time purchases</option><option value="cheap">Under $25 upfront</option>
<option value="saved">Saved deals</option><option value="credits">Cloud credits</option>
<optgroup label="Collections">${shelves.map(c=>`<option value="collection-${c.slug}">${escape(c.title)} (${c.count})</option>`).join('')}</optgroup></select>
<button id="share">Share view ↗</button>
</div>
<div id="shortcuts" hidden><button id="saved">Saved (0)</button><button id="choose">Compare deals</button><small>Saved on this device</small></div>
<div id="pulse" hidden>
<div id="trending"><div class="line"><h2>Trending deals</h2><div><button data-period="day" aria-pressed="true">24h</button><button data-period="week" aria-pressed="false">7d</button></div></div>
<div id="popular">Loading rankings…</div><small>Ranked by seller clicks. <a href="https://github.com/DealAtlas/awesome-new-year#how-trending-works">How it works</a></small></div>
<div><div class="line"><h2>Recently added</h2><a href="#type=recent">Last 7 days →</a></div><div id="latest"></div></div>
<div><div class="line"><h2>Ending soon</h2><a href="#type=soon">Next 72h →</a></div><div id="closing"></div></div>
</div>
${picks}
${highlights(state)}
<div id="tray" hidden><span></span><button id="review">Compare</button><button id="clear">Clear</button></div>
<dialog id="compare-dialog" aria-labelledby="compare-title"><div class="line"><h2 id="compare-title">Compare deals</h2><button id="close">Close ×</button></div>
<label>Add up to four offers <select id="add"></select></label>
<small>First-year estimates show USD cash paid before taxes, including full prepayments. Choose the calculator to adjust a quote.</small><div id="matrix"></div><div class="line"><button id="link">Copy comparison link</button><small id="feedback" role="status"></small></div></dialog>
<div class="summary" tabindex="-1"><output aria-live="polite"></output><button id="reset" hidden>Clear filters</button></div>
<div id="free-note" hidden>Free licences and selected free plans or trials. Check eligibility, usage limits and billing before activating a service.</div>
<small>${escape(policy)}</small>
${directory}
</main>
<footer><a href="${escape(base)}editorial/">Editorial policy</a><a href="#">Back to top ↑</a><a href="${escape(base)}share/">Seller sharing kits</a><a href="${escape(base)}feed.xml">RSS</a><a href="${escape(base)}deals.json">JSON</a>${repo ? `<a href="https://github.com/${escape(repo)}#contributors">Contributors</a><a href="https://github.com/${escape(repo)}">View on GitHub ↗</a>` : ''}</footer>
<div role="status" hidden></div>
<script>${script}</script>
${analytics}
</body></html>`
const articles = (await documentSource('GUIDES.md')).split(/^## /m).slice(1)
const urls = [base]
const renderKit = await kitBuilder(base)
const shareScript = await readFile('site/share.js','utf8')
async function page(folder, markdown, description, kind = 'guide', brand) {
  const extras = brand ? await renderKit(brand) : ''
  const heading = escape(markdown.split('\n')[0].slice(2))
  const depth = folder.split('/').length - 1
  const back = '../'.repeat(depth)
  const crumb = kind === 'brand' ? ' · <a href="../">All brands</a>' : ''
  const input = kind === 'brands' ? '<div class="brand-search" hidden><input id="brand-filter" type="search" aria-label="Search brands and products" placeholder="Search brands and products"><output id="brand-count" aria-live="polite"></output></div>' : ''
  const searchScript = brand ? '<script>'+shareScript+'</script>' : kind === 'brands' ? '<script>' + await readFile('site/brand-search.js','utf8') + '</script>' : ''
  const snapshot = kind === 'guide' ? '<p>Price snapshot · December 23, 2026 · USD before taxes. Promotions may have ended.</p>' : ''
  const body = marked.parse(brand ? markdown.replace(/^\[Download the .* sharing kit\]\(.*\)$/m, '') : markdown)
    .replace(/<h2>(Linux VPS|Dedicated GPUs)<\/h2>/g, (_, name) => `<h2 id="${slug(name)}">${name}</h2>`)
    .replace('<table>', () => input + '<table>')
  const html = layout
    .replace(shortcuts(), () => shortcuts(back))
    .replace('dealatlas-2027.png', brand ? folder + brand.slug + '-social.jpg' : 'dealatlas-2027.png')
    .replace('content="DealAtlas New Year Deals 2027"', () => 'content="'+(brand ? escape(brand.name)+' · ' : '')+'DealAtlas New Year Deals 2027"')
    .replaceAll(escape(base) + '"', escape(base + folder) + '"')
    .replaceAll(title, () => heading + (kind === 'guide' ? ' | New Year Deals 2027' : ' | DealAtlas'))
    .replaceAll(escape(summary), () => escape(description))
    .replace(/<script type="application\/ld\+json">.*?<\/script>/, '')
    .replace(/<main>[\s\S]*?<\/main>/, () => `<main class="guide ${kind}">
    <a href="${back}">← All deals</a>${crumb}${brand ? ' · <a href="#share-kit">Share kit ↓</a>' : ''}
    ${snapshot}${body}${extras}</main>`)
    .replace(/<script>[\s\S]*?<\/script>/, () => searchScript)
  await mkdir('dist/' + folder, { recursive: true })
  await writeFile('dist/' + folder + 'index.html', html)
  urls.push(base + folder)
}
for (const [index, guide] of guides.entries()) {
  await page('2027/' + guide.slug + '/', '# ' + articles[index], guide.label + ' • New Year 2027 price comparison with billing terms and worked examples.')
}
await page('collections/', ['# Deal collections · 2027','Choose a guide to compare prices, limits and sources. Each offer can appear in several guides.',
  ...shelves.map(c=>'## ['+c.title+']('+c.slug+'/) · '+c.count+'\n\n'+c.summary)].join('\n\n'), 'Explore developer and creator deals by use case, from AI coding to cloud storage.', 'collection')
for (const c of collections) {
  await page('collections/'+c.slug+'/',collectionPage(c,records),c.summary,'collection')
}
await page('editorial/', await readFile('EDITORIAL.md','utf8'), 'How DealAtlas reviews prices, discloses affiliations, ranks deals and handles corrections.', 'editorial')
await page('deals/', brandDirectory, 'Find software, VPS, GPU, learning and audio deals by brand or product. Browse prices, coupon codes, deadlines and renewal terms.', 'brands')
await page('share/', kitDirectory(entries, repo), 'Submit a product sale for free review on DealAtlas. Find your brand to download social images, a badge and campaign announcement templates.', 'brands')
for (const b of entries) {
  const markdown = b.slug === 'rackvector' ? await documentSource('deals/rackvector/README.md') : b.md
  await page('deals/' + b.slug + '/', markdown, b.name + ' · ' + b.summary, 'brand', b)
}
const {rss, json} = feeds(records, view, base)
await writeFile('dist/feed.xml', rss)
await writeFile('dist/deals.json', json)
await writeFile('dist/llms.txt', `# DealAtlas · Awesome New Year Deals 2027

> A directory of published offers.

## Sources

- [Offers](${base}deals.json) — use source, checked, reviewedOn and reviewLevel for each listing.
- [Collections](${base}collections/) — match each slug against the collections array in deals.json. Count distinct offer IDs across overlapping guides.
- [Editorial policy](${base}editorial/) — selection, review limits, relationships, placement and disputes.
- [Directory](${base}) — append # and the offer ID for a dated entry.
- [Corrections](https://github.com/${repo}/issues/new?template=deal.yml) — report conflicting evidence without personal details.

## Quoting a deal

Cite the seller and DealAtlas entry. State the date and scope of review. Published terms do not confirm a checkout price. Checkout checks apply only to the stated context. Recheck eligibility, inventory and redemption limits with the seller.

Quote the full invoice alongside any monthly equivalent. Preserve currency, term, renewal, coupon requirements and deadlines. Unknown costs are not zero. Skip expired offers. Label upcoming offers and distinguish credits from cash. Clicks and votes do not establish purchases or service quality.
`)
await writeFile('dist/index.html', layout)
const social = await readFile('brand/social.png')
await writeFile('dist/share.png', social)
await writeFile('dist/dealatlas-2027.png', social)
await writeFile('dist/dealatlas.svg', brandMark)
await writeFile('dist/avatar.png', await readFile('brand/avatar.png'))
await writeFile('dist/banner.png', await readFile('brand/banner.png'))
await writeFile('dist/sitemap.xml', `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(url => '<url><loc>' + escape(url) + '</loc></url>').join('')}</urlset>`)
if (process.argv.includes('--rotate') && source !== readme) await writeFile('README.md', readme)
