import { collections, standing } from './collections.mjs'
import { execFileSync } from 'node:child_process'

const excludedFromPicks = new Set(['rackvector'])

export const summary = 'Compare New Year 2027 deals on software, AI tools and cloud hosting. Submit your product sale to reach developers, creators and small teams.'
export const policy = 'Listed means we reviewed the published terms. Checkout checked means we confirmed the discounted total before payment. Prices are USD unless marked otherwise. December dates are in 2026 and January dates in 2027.'

// A price edit, rename or move between tables must not turn an old offer into a new arrival.
export function firstSeen() {
  const result = new Map()
  const history = execFileSync('git', ['log','--reverse','--format=commit:%ct','-U0','--','README.md'], {encoding:'utf8', maxBuffer: 32 * 1024 * 1024})
  let timestamp
  for (const line of history.split('\n')) {
    if (line.startsWith('commit:')) timestamp = Number(line.slice(7)) * 1000
    const row = line.match(/^\+\| \[([^\]]+)\]\((https:\/\/[^)]+)\)/)
    if (!row) continue
    const name = row[1] === 'RackVector Linux VPS Pro' ? 'RackVector Year-End VPS' : row[1]
    if (!result.has(name)) result.set(name, timestamp)
  }
  return result
}

const choices = [
  ['Massed Compute RTX PRO 6000', 'Rent four Blackwell GPUs', '$7.97/hr', 'New 4× instances with `RTXP6K-YE26`. Billing continues while stopped.'],
  ['Linotype BioPlasm', 'Try a display typeface', 'Free', 'Single-user desktop licence with `AQUASPLASH`.'],
  ['Namecheap', 'Register a .dev domain', '$10.98', 'First year with `WRAPDOM`, including the ICANN fee.'],
  ['Rowpunk', 'Inspect local CSV and Parquet files', '$7.99 once', 'One Mac per licence.'],
  ['PaneFlow', 'Build a presentation', '$24/year', 'Two annual payments equal the $48 lifetime licence.'],
  ['t0ggles', 'Manage a team of five', '$150', 'Five annual seats renew at $300 total at the listed rate.'],
  ['Truobox VPS Pro M', 'Host a project with daily backups', '$83.40', 'One year on the 8 GB plan. Same listed price at renewal.'],
  ['AtlasMCP Pro', 'Connect WordPress to an MCP client', '$4.19', 'First month for new customers, then $5.99/month.']
]
const website = 'https://dealatlas.github.io/awesome-new-year/'
const repository = 'https://github.com/DealAtlas/awesome-new-year'
const icons = {
  'AI and automation': '🤖', 'Developer tools': '🛠️', 'Hosting and domains': '☁️', 'GPU & AI Infrastructure': '⚡',
  'Design and video': '🎨', 'Audio and music': '🎧', 'Business and productivity': '📋', Learning: '📚', Hardware:'⌨️', Gaming:'🎮', 'Security and storage':'🔒', 'Marketing and sales':'📈'
}
const stamp = ms => new Date(ms).toLocaleDateString('en-US', {timeZone:'UTC',month:'short',day:'numeric'})
const badge = (label, value, color, href) => `[![${value} ${label}](https://img.shields.io/badge/${label}-${value}-${color}?style=flat-square)](${href})`

export function overview(records, now) {
  const active = records.filter(r => r.status === 'seasonal')
  const recent = active.filter(r => r.added && now >= r.added && now - r.added < 7 * 86400000)
    .sort((a,b) => b.added - a.added || a.name.localeCompare(b.name,'en'))
  const closing = active.filter(r => r.end > now && r.end - now <= 72 * 3600000)
    .sort((a,b) => a.end - b.end)
  const picked = new Map()
  const picks = choices.flatMap(([name, goal, price, note]) => {
    const r = active.find(item => item.name === name && !excludedFromPicks.has(item.brand))
    if (!r || picked.get(r.brand)>=2) return []
    const expected = { t0ggles: ['$30 per seat','$60'], PaneFlow: ['$24/year','$48'], 'AtlasMCP Pro': ['$4.19','$5.99/mo'] }
    const terms = r.price + ' ' + r.terms
    const amounts = expected[name] || [price.split(' ')[0]]
    if (!amounts.every(value => terms.includes(value))) return []
    picked.set(r.brand,(picked.get(r.brand)||0)+1)
    return [{...r, goal, price, note}]
  })
  return { active, recent, closing, picks }
}

export function readmeTop(intro, records, entries, view, archived) {
  const { active, recent, closing, picks } = view
  const categories = [...new Set(active.map(r => r.category))]
  const catLinks = categories.map(name => {
    const rows = active.filter(row => row.category === name)
    return `${icons[name] || '•'} [${name} (${rows.length})](#${rows[0].categoryId})`
  })
  const left = catLinks.filter((_,i) => [...Object.keys(icons).slice(0,4),'Hardware','Security and storage'].includes(categories[i]))
  const right = catLinks.filter(link => !left.includes(link))
  const table = left.length && right.length
    ? ['| Build & deploy | Create & work |','| --- | --- |', ...Array.from({length:Math.max(left.length,right.length)}, (_,i) => `| ${left[i] || ''} | ${right[i] || ''} |`)]
    : [catLinks.join(' · ')]
  const panel = intro.match(/<!-- featured -->[^]*?<!-- \/featured -->/)[0]
  const mini = (rows, date) => rows.filter((r,i)=>rows.slice(0,i).filter(x=>x.brand===r.brand).length<2).slice(0,4).map(r => `[${r.name}](deals/${r.brand}/) (${date(r)})`).join(' · ')
  const latest = Math.max(0,...records.map(r => r.checkedAt || 0))
  const quick = [
    '[Free developer stack](' + website + '#starter)', '[Build & share a stack](' + website + '#stack)', '[Savings calculator](' + website + '#calculator)',
    '[Under $10](' + website + '#type=under10)', '[Lifetime](' + website + '#type=lifetime)', '[Student deals](#github-student-deals)', '[No card required](' + website + '#type=nocard)', '[Community votes](' + website + '#votes)',
    '[Trending deals](' + website + '#trending)', '[Compare deals](' + website + '#compare)', '[Saved deals](' + website + '#type=saved)',
    '[Under $25 upfront](' + website + '#type=cheap)', '[One-time purchases](' + website + '#type=once)',
    '[Ending in 72 hours](' + website + '#type=soon)', '[Cloud & GPU credits](#ongoing-cloud-credits)',
    ...(records.some(r => r.status === 'upcoming') ? ['[Upcoming deals](#upcoming)'] : []),
    ...(archived ? ['[Archive](#expired-offers)'] : [])
  ]
  const counts = [
    badge('listings',records.length,'2546ed',website),
    badge('seasonal',active.length,'2546ed','#browse-by-category'),
    badge('ongoing',records.filter(r => r.status === 'ongoing').length,'6045be','#browse-by-category'),
    badge('brands',entries.length,'147357','deals/'),
    badge('categories',new Set(records.filter(r=>r.status!=='upcoming').map(r=>r.category)).size,'101d44','#browse-by-category'),
    ...(latest ? [badge('latest%20check',new Date(latest).toISOString().slice(0,10).replaceAll('-','.'),'495872','CONTRIBUTING.md#review-policy').replace('latest%20check]', 'latest check]')] : [])
  ]
  return [
    '# Awesome New Year Deals 2027',
    '[![DealAtlas · Software deals. Clear terms.](brand/banner.png)](' + website + ')',
    summary, counts.join(' '),
    '**[Search all deals](' + website + ')** · **[Brands A–Z](deals/)** · [Submit or fix a deal](' + repository + '/issues/new?template=deal.yml) · [Seller sharing kits](' + website + 'share/) · [Subscribe via RSS](' + website + 'feed.xml)',
    '### [Browse collections](' + website + 'collections/)',
    collections.filter(c=>records.some(r=>r.collections?.includes(c.slug))).map(c=>'['+c.title+']('+website+'collections/'+c.slug+'/)').join(' · '),
    '### Browse by category',
    categories.length ? table.join('\n') : 'The seasonal sale has closed. Browse the archive or ongoing cloud credits below.',
    '**Year-round programs** · ' + [...new Map(records.filter(r=>standing.has(r.category)).map(r=>[r.category,r.categoryId]))].map(([label,id])=>'['+label+'](#'+id+')').join(' · '),
    quick.join(' · '),
    ...(!picks.length ? [] : ["### Editor’s picks", 'Selected for clear pricing and practical use cases. Follow the product links for terms and sources.',
      ['| Goal | Listed price | What to know |','| --- | --- | --- |',
        ...picks.map(r => `| **[${r.name}](deals/${r.brand}/)** · ${r.goal} | **${r.price}** | ${r.note} Ends ${r.deadline}. |`)].join('\n')]),
    '[Compare VPS costs](GUIDES.md#what-does-a-1-vps-cost-over-a-year) · [Annual vs lifetime](GUIDES.md#when-does-a-lifetime-software-licence-pay-off) · [Budget for five seats](GUIDES.md#what-does-project-management-cost-for-five-people)',
    panel,
    ...(recent.length ? ['### Recently added · UTC', mini(recent,r=>stamp(r.added)) + ' · [All additions this week](' + website + '#type=recent)'] : []),
    ...(closing.length ? ['### Ending soon',mini(closing,r=>r.deadline) + ' · [All offers ending in 72 hours](' + website + '#type=soon)'] : []),
    '**How we check deals** · ' + policy + ' [Review standards and corrections](EDITORIAL.md).'
  ].join('\n\n') + '\n\n'
}

export function feeds(records, view, base) {
  const xml = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  const entries = view.active.filter(r => r.added).sort((a,b) => b.added-a.added)
  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>DealAtlas · New Year Deals 2027</title><link>${xml(base)}</link>
<description>Seasonal software and infrastructure offers with upfront prices and deadlines.</description>
${entries.map(r=>`<item><title>${xml(r.name + ' — ' + r.price)}</title>
<link>${xml(base+'#'+r.id)}</link><guid isPermaLink="false">dealatlas:2027:${r.id}</guid>
<pubDate>${new Date(r.added).toUTCString()}</pubDate>
<description>${xml(r.terms + ' Ends ' + r.deadline + '. ' + r.checked + ' Source: ' + r.source)}</description></item>`).join('\n')}
</channel></rss>\n`
  const iso = ms => ms ? new Date(ms).toISOString() : null
  const data = records.map(({checkedAt,added,start,end,...r}) => ({
    ...r,
    reviewLevel:r.checked?.startsWith('Checkout checked') ? 'checkout_checked' : r.checked?.startsWith('Listed') ? 'published_terms' : null,
    reviewedOn:iso(checkedAt)?.slice(0,10) ?? null,
    added:iso(added),start:iso(start),end:iso(end), details:base+'deals/'+r.brand+'/'
  }))
  return { rss, json: JSON.stringify({edition:2027,reviewPolicy:base+'editorial/',offers:data},null,2)+'\n' }
}
