export const start = Date.parse('2026-12-23T13:00:00Z')
export const end = Date.parse('2027-01-10T13:00:00Z')
const url = 'https://rackvector.com/awesome-ny'
const plan = 'RackVector Starter VPS'
const terms = 'Use `AWESOME-NY` for 20% off and 18 bonus months on the three-year term. One per account, 100 total. Standard renewal rates apply.'
const price = '**$0.99/mo effective** · $53.60 upfront for 54 months. 2 GB RAM, 20 GB NVMe at eligible locations.'
const product = '[' + plan + '](' + url + ') · AMD EPYC Milan (project affiliate)'
const status = {
  preview: 'Preview · Scheduled for Dec 24, 2026 at 00:00 Sydney time',
  open: 'Starter available at last check · Ends Jan 10, 2027, Sydney time',
  pending: 'Availability unconfirmed · Check RackVector before ordering',
  closed: 'All 100 offers claimed',
  ended: 'Offer ended'
}

export function detect(html) {
  if (html.includes('All 100 offers claimed')) return 'closed'
  if (html.includes('Campaign preview')) return 'pending'
  const starter = html.match(/<article\b[^>]*>[^]*?<\/article>/g)?.find(card => card.includes('Choose Starter'))
  return starter?.includes('/checkout/core-vps-pro-2?') && starter.includes('offer=awesome-ny') &&
    starter.includes('$53.60') && starter.includes('$0.99') ? 'open' : 'pending'
}

export async function availability(now, publish, source) {
  if (now < start) return 'preview'
  if (now >= end) return 'ended'
  if (!publish) return Object.keys(status).find(key => source.includes(status[key]) && ['open','closed'].includes(key)) || 'pending'
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(12000) })
    if (response.ok) return detect(await response.text())
  } catch (error) { console.warn(error.message) }
  return 'pending'
}

export function updateDetails(md, state) {
  return md.replace(/^> \*\*AWESOME-NY\*\*.*$/m, '> **AWESOME-NY** · ' + status[state] + '.')
    .replace(/^> \*\*AWESOME-GPU\*\*.*$/m, '> **AWESOME-GPU** · ' + (state === 'ended'
      ? 'Offer ended.' : '$500 off the first yearly invoice through Jan 10, 2027, Sydney time.'))
}

export function feature(source, state) {
  const closed = state === 'closed' || state === 'ended'
  const label = status[state]
  const featured = state === 'ended' ? '[RackVector pricing archive](deals/rackvector/)' : [
    '### Featured Exclusive Deals', '',
    '| RackVector × DealAtlas | What you pay | Code | Availability |',
    '| --- | --- | --- | --- |',
    ...closed ? [] : ['| **[Linux VPS](https://rackvector.com/awesome-ny)** | **$0.99/mo effective** · $53.60 upfront for 54 months | `AWESOME-NY` | ' + label + ' |'],
    '| **[Dedicated GPU](https://rackvector.com/awesome-gpu)** | **$999 for the first year** on RTX 4090 · $500 off | `AWESOME-GPU` | Ends Jan 10, 2027, Sydney time |',
    '', '[Compare 4 VPS plans and 6 GPUs](deals/rackvector/) · RackVector is affiliated with DealAtlas.'
  ].join('\n')
  let result = source.replace(/<!-- featured -->[^]*?<!-- \/featured -->/, () =>
    '<!-- featured -->\n' + featured + '\n<!-- /featured -->')
  if (state === 'ended') return result
  result = result.replace(/^\| \[RackVector Starter VPS\].*\n/m, '')
  const active = '| ' + product + ' | ' + price + ' | ' + terms + ' | Jan 10 · Sydney time | Listed Dec 23, 2026 |'
  if (state === 'open') {
    const anchor = /(## Hosting and domains\n[^]*?\n\| --- .*?\n)([^]*?)(?=\n\n)/
    if (!anchor.test(result)) throw Error('Missing hosting table')
    return result.replace(anchor, (_, head, body) => {
      const rows = body.split('\n')
      const next = rows.findIndex(row => /\| Jan (?:1[0-9]|2[0-9]|3[01]) /.test(row))
      rows.splice(next < 0 ? rows.length : next, 0, active)
      return head + rows.join('\n')
    })
  }
  if (closed) return result
  const upcoming = '| ' + product + ' | ' + price + ' `AWESOME-NY` · ' + label + ' | Dec 24 · Sydney time to Jan 10 · Sydney time | Listed Dec 23, 2026 |'
  if (!result.includes('## Upcoming\n')) {
    result = result.replace('## Ongoing cloud credits', '## Upcoming\n\n| Product | Announced offer | Deal window | Source check |\n| --- | --- | --- | --- |\n\n## Ongoing cloud credits')
      .replace('[GPU credits]', '[Upcoming deals](#upcoming) · [GPU credits]')
  }
  return result.replace(/(## Upcoming\n[^]*?\n\| --- .*?\n)/, (_, header) => header + upcoming + '\n')
}

export function highlights(state) {
  if (state === 'ended') return '<nav><a href="deals/rackvector/">RackVector pricing archive</a></nav>'
  return `<aside class="exclusive" data-end="${end}">
    <h2>Featured Exclusive Deals</h2>
    <div class="cards">
    ${state === 'closed' ? '' : `<a href="deals/rackvector/#linux-vps">
      <b>RackVector · Linux VPS</b><strong>$0.99/mo effective</strong>
      <span>$53.60 upfront for 54 months</span><span><code>AWESOME-NY</code></span><small>${status[state]}</small></a>`}
    <a href="deals/rackvector/#dedicated-gpus">
      <b>RackVector · Dedicated GPU</b><strong>$999 for year one</strong>
      <span>RTX 4090 · $500 off the first annual invoice</span><span><code>AWESOME-GPU</code></span><small>Ends Jan 10, 2027, Sydney time</small></a>
    </div>
    <small>RackVector is affiliated with DealAtlas. <a href="deals/rackvector/">Compare VPS and GPU plans →</a></small>
  </aside>`
}
