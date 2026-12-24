import { standing } from './collections.mjs'
import { marked } from 'marked'
import { mkdir, writeFile } from 'node:fs/promises'
import { brands } from './brands.mjs'

const owners = new Map()
const bySlug = new Map()
for (const brand of brands) {
  if (!/^[a-z0-9-]+$/.test(brand.slug) || bySlug.has(brand.slug)) throw Error('Invalid brand slug ' + brand.slug)
  bySlug.set(brand.slug, brand)
  for (const name of brand.products) {
    if (owners.has(name)) throw Error('Duplicate brand assignment for ' + name)
    owners.set(name, brand)
  }
}

export function owner(name) {
  const brand = owners.get(name)
  if (!brand) throw Error('Assign a brand in site/brands.mjs for ' + name)
  return brand
}

const report = 'https://github.com/DealAtlas/awesome-new-year/issues/new?template=deal.yml'
function offerText(row) {
  const [product, price, ...rest] = row.values
  const check = rest.pop()
  const date = rest.length === 2 ? rest.pop() : null
  const terms = rest[0]
  const period = row.status === 'Upcoming' ? 'Scheduled for ' + terms :
    date ? (row.status === 'Archived' ? 'Ended ' : 'Ends ') + date : 'Standing benefit'
  return [
    '### ' + product,
    '**' + period + '** · ' + check,
    price,
    ...row.status === 'Upcoming' ? [] : [terms]
  ].join('\n\n')
}

export function profiles(sections) {
  const groups = new Map(brands.map(b => [b.slug, []]))
  const seen = new Set()
  for (const section of sections) {
    const category = section.split('\n')[0]
    const table = marked.lexer(section).find(t => t.type === 'table')
    if (!table) continue
    for (const cells of table.rows) {
      const name = cells[0].tokens[0].text
      const b = owner(name)
      if (seen.has(name)) throw Error('Duplicate listing ' + name)
      seen.add(name)
      const status = standing.get(category) || ({ Upcoming: 'Upcoming', 'Expired offers': 'Archived' })[category] || 'Seasonal'
      groups.get(b.slug).push({ name, status, values: cells.map(c => c.text) })
    }
  }
  return brands.map(b => {
    const rows = groups.get(b.slug)
    if (!rows.length) throw Error('No offers for ' + b.name)
    const related = bySlug.get(b.related)
    if (!related) throw Error('Unknown related brand ' + b.related)
    const statuses = [...new Set(rows.map(r => r.status))].join(' · ')
    const archive = statuses === 'Archived'
    const summary = b.compact
      ? [...new Set(rows.map(r => r.name))].slice(0,3).join(' · ') + (rows.length > 3 ? ' and '+(rows.length-3)+' more' : '')
      : b.summary
    const md = [
      '# ' + b.name + (statuses === 'Ongoing' ? (b.slug === 'amd' ? ' GPU credits' : ' cloud credits') : ' New Year deals 2027'),
      ...(b.compact ? [] : [summary]),
      '> **' + (archive ? 'Archived · The advertised window has closed. Prices below are historical.' : statuses) + '**',
      '## ' + (rows.length > 1 ? 'Compare the offers' : 'Offer details'),
      ...rows.map(offerText),
      'Prices are in USD unless marked otherwise. December dates refer to 2026 and January dates to 2027.',
      ...(b.compact ? [
        ...(b.tip ? [b.tip] : []),
        ...(archive ? [] : [b.category === 'GitHub Student Deals'
          ? 'Sign in to GitHub Education, verify enrollment and find **'+b.name+'** in the Student Developer Pack. Check when access ends before activating.'
          : 'Open the linked product above to confirm current eligibility and pricing.'])
      ] : [
      '## ' + (archive ? 'How the offer worked' : 'How to redeem'),
      b.how,
      '## ' + b.question,
      b.answer,
      '## ' + (statuses === 'Ongoing' || ['slanted','pointblank','great-learning','learners-ink'].includes(b.slug) ? 'Access and extra costs' : 'Renewal and licence terms'),
      b.renewal]),
      '---',
      '[Download the '+b.name+' sharing kit](https://dealatlas.github.io/awesome-new-year/deals/'+b.slug+'/#share-kit)',
      '[All brands](../) · [Explore ' + related.name + '](../' + related.slug + '/) · [Report a correction](' + report + ')',
      'Each product title links to the source. “Listed” means the public terms were reviewed. Confirm your region and final amount at checkout.'
    ].join('\n\n') + '\n'
    return { ...b, summary, rows, statuses, md }
  })
}

export async function makeDirectory(entries, publish) {
  const content = [
    '# New Year deals by brand',
    '',
    'Browse ' + entries.length + ' brand guides. Each guide lists prices, eligibility, sources and what to check before paying.',
    '',
    '[Search all offers](https://dealatlas.github.io/awesome-new-year/) · [Review policy](https://github.com/DealAtlas/awesome-new-year/blob/main/CONTRIBUTING.md#review-policy)',
    '',
    '| Brand | Products | Status |',
    '| --- | --- | --- |',
    ...entries.map(b => '| [' + b.name + '](' + b.slug + '/) | ' + b.rows.map(r => r.name).join(', ') + ' | ' + b.statuses + ' |'),
    ''
  ].join('\n')
  if (publish) {
    for (const entry of entries) {
      if (entry.slug === 'rackvector') continue // Dedicated comparison and availability checks
      const dir = 'deals/' + entry.slug
      await mkdir(dir, {recursive:true})
      await writeFile(dir + '/README.md', entry.md)
    }
    await writeFile('deals/README.md', content)
  }
  return content
}

// Keep the seller link in each row, with direct routes to the guides below the table.
export function linkCategories(readme) {
  return readme.split(/^## /m).map((section, index) => {
    const clean = section.replace(/^Brand guides · .*\n\n/m, '')
    if (!index || clean.startsWith('Expired offers\n')) return clean
    const table = marked.lexer(clean).find(t => t.type === 'table')
    if (!table) return clean
    const group = new Set(table.rows.map(row => owner(row[0].tokens[0].text)))
    const links = brands.filter(b => group.has(b)).map(b => '[' + b.name + '](deals/' + b.slug + '/)')
    const end = clean.indexOf('\n\n', clean.indexOf('\n| ['))
    if (end < 0) throw Error('Missing space after table: ' + clean.split('\n')[0])
    return clean.slice(0, end) + '\n\nBrand guides · ' + links.join(' · ') + clean.slice(end)
  }).join('## ')
}
