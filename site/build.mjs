import { availability, feature, highlights, updateDetails } from './rackvector.mjs'
import { rotate, boundary } from './season.mjs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { marked } from 'marked'

const source = await readFile('README.md', 'utf8')
const now = Date.now()
const publish = process.argv.includes('--rotate')
const state = await availability(now, publish, source)
console.log('RackVector Starter:', state)
const readme = rotate(feature(source, state), now)
async function documentSource(path) {
  const original = await readFile(path, 'utf8')
  const updated = updateDetails(original, state)
  if (publish && original !== updated) await writeFile(path, updated)
  return updated
}
const [intro, ...sections] = readme.split(/^## /m)
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const slug = name => name.toLowerCase().replaceAll('&', '').replaceAll(' ', '-')
const ids = new Set()
let seasonal = 0
let position = 0
const items = []
const categories = []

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
  const standard = !['upcoming', 'ongoing-cloud-credits'].includes(id)
  if (standard) {
    seasonal += table.rows.length
    if (!intro.includes(`[${name} (${table.rows.length})](#${id})`)) throw Error('Check category count for ' + name)
  }
  categories.push(`<option value="${escape(id)}">${escape(name)} (${table.rows.length})</option>`)
  const rows = table.rows.map(cells => {
    const product = cells[0].tokens[0]
    if (product?.type !== 'link' || cells.some(cell => !cell.text)) throw Error(cells[0].text)
    const key = slug(product.text).replace(/[^a-z0-9-]/g, '')
    if (!key || ids.has(key)) throw Error('Duplicate or invalid product ' + key)
    ids.add(key)
    items.push({ '@type': 'ListItem', position: ++position, name: product.text, url: product.href })
    const checked = inline(cells.pop())
    const [title, offer, terms, deadline] = cells.map(inline)
    const window = id === 'upcoming' ? cells[2].text.split(' to ') : []
    const start = window.length ? boundary(window[0], true) : 0
    const end = deadline || window.length ? boundary(window[1] || cells[3].text) : 0
    const date = window.length ? terms : deadline && 'Ends ' + deadline
    return `<article id="${key}" data-start="${start}" data-end="${end}">
      <div class="product">${title.replace(' · ', '<br>')}</div>
      <div class="price">${offer}</div>
      <div class="terms">${id === 'upcoming' ? '' : terms}</div>
      <div class="date">${date || 'Ongoing'}<br><small>${checked}</small></div>
      <button class="copy" aria-label="Copy link to ${escape(product.text)}" title="Copy link">⧉</button>
    </article>`
  })
  return `<section data-category="${escape(id)}"><h2>${escape(name)}</h2>${rows.join('\n')}</section>`
}).join('\n')
if (!intro.includes(`**${seasonal} seasonal deals**`)) throw Error('Update the seasonal total')

const repo = process.env.GITHUB_REPOSITORY || 'DealAtlas/awesome-new-year'
const base = (process.env.PAGE_URL || 'https://dealatlas.github.io/awesome-new-year/').replace(/\/+$/, '') + '/'
const title = 'Awesome New Year Deals 2027 | Software, AI and VPS promo codes'
const schema = JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList',
  name: title, itemListElement: items }).replaceAll('<', '\\u003c')
const details = intro.split('\n').find(line => line.startsWith('**2027 edition'))
const css = await readFile('site/style.css', 'utf8')
const script = await readFile('site/filter.js', 'utf8')
await mkdir('dist', { recursive: true })
const guides = [
  { slug: 'vps-deals', label: 'VPS annual costs' },
  { slug: 'lifetime-software', label: 'Lifetime vs annual' },
  { slug: 'team-software', label: 'Team budgets' }
]
const layout = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="google-site-verification" content="VzILJymI7P5JiiFO3XYhMuL94gh35xcSUf-L8z1qBkg">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${escape(intro.split('\n')[2])}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${escape(intro.split('\n')[2])}">
<meta property="og:image" content="${escape(base)}share.png">
<meta name="twitter:card" content="summary_large_image">
<meta property="og:type" content="website">
${base ? `<link rel="canonical" href="${escape(base)}"><meta property="og:url" content="${escape(base)}">` : ''}
<script type="application/ld+json">${schema}</script>
<style>${css}</style>
</head>
<body>
<header><b>✳ &nbsp; DEALATLAS</b>
${repo ? `<a href="https://github.com/${escape(repo)}/issues/new?template=deal.yml">Submit a deal ↗</a>` : ''}
</header>
<main>
<h1>New Year Deals <em>2027</em></h1>
<p>${escape(intro.split('\n')[2])}</p>
<nav>${guides.map(g => `<a href="2027/${g.slug}/index.html">${g.label}</a>`).join('')}</nav>
${highlights(state)}
<div class="tools" hidden>
<input type="search" aria-label="Search deals" placeholder="Search products, codes or keywords">
<select aria-label="Category"><option value="">All categories</option>${categories.join('')}</select>
<select id="when" aria-label="Offer type">
<option value="">All offers</option><option value="soon">Ending in 72 hours</option>
<option value="once">One-time purchases</option><option value="cheap">Under $25 upfront</option>
<option value="credits">Free credits</option></select>
<button id="share">Share view ↗</button>
</div>
<div class="summary"><output aria-live="polite"></output><button id="reset" hidden>Clear filters</button></div>
<small>${marked.parseInline(details)}</small>
${directory}
</main>
<footer><a href="#">Back to top ↑</a>${repo ? `<a href="https://github.com/${escape(repo)}">View on GitHub ↗</a>` : ''}</footer>
<div role="status" hidden></div>
<script>${script}</script>
</body></html>`
const articles = (await documentSource('GUIDES.md')).split(/^## /m).slice(1)
guides.push({ slug: 'rackvector', label: 'RackVector VPS and GPU offers' })
articles.push((await documentSource('deals/rackvector/README.md')).slice(2))
const urls = [base]
for (const [index, guide] of guides.entries()) {
  const folder = (guide.slug === 'rackvector' ? 'deals/' : '2027/') + guide.slug + '/'
  const heading = escape(articles[index].split('\n')[0])
  const description = guide.slug === 'rackvector'
    ? 'Compare RackVector VPS prices for 18, 36 and 54 months, plus annual GPU rental discounts, first invoices and renewal rates.'
    : escape(guide.label + ' • New Year 2027 price comparison with billing terms and worked examples.')
  const html = layout.replaceAll(escape(base) + '"', escape(base + folder) + '"')
    .replaceAll(title, heading + (guide.slug === 'rackvector' ? ' | DealAtlas' : ' | New Year Deals 2027'))
    .replaceAll(escape(intro.split('\n')[2]), description)
    .replace(/<script type="application\/ld\+json">.*?<\/script>/, '')
    .replace(/<main>[\s\S]*?<\/main>/, () => `<main class="guide">
    <a href="../../index.html">← All deals</a>
    <p>Price snapshot · December 23, 2026 · USD before taxes. Promotions may have ended.</p>
    ${marked.parse('# ' + articles[index]).replace(/<h2>(Linux VPS|Dedicated GPUs)<\/h2>/g, (_, name) => `<h2 id="${slug(name)}">${name}</h2>`)}</main>`)
    .replace(/<script>[\s\S]*?<\/script>/, '')
  await mkdir('dist/' + folder, { recursive: true })
  await writeFile('dist/' + folder + 'index.html', html)
  urls.push(base + folder)
}
await writeFile('dist/index.html', layout)
await writeFile('dist/share.png', await readFile('site/share.png'))
await writeFile('dist/sitemap.xml', `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(url => '<url><loc>' + escape(url) + '</loc></url>').join('')}</urlset>`)
if (process.argv.includes('--rotate') && source !== readme) await writeFile('README.md', readme)
