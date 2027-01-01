export const end = Date.parse('2027-01-10T13:00:00Z')
const url = 'https://rackvector.com/new-year-sale'
const deadline = 'Ends Jan 10, 2027, Sydney time'

export const updateDetails = (md, now) => md.replace(/^> \*\*New Year Sale\*\*.*$/m, '> **New Year Sale** · ' +
  (now < end ? 'Through Jan 10, 2027, Sydney time. No code needed.' : 'Offer ended.'))

// The sale rows live in the main table, where season.mjs archives them at the deadline.
export function feature(source, now) {
  const featured = now >= end ? '[RackVector pricing archive](deals/rackvector/)' : [
    '### Featured: RackVector New Year Sale', '',
    '| Offer | What you pay | Renewal | Availability |',
    '| --- | --- | --- | --- |',
    '| **[Spark VPS](' + url + ')** | **$0.98/mo effective** · $35.20 upfront for 3 years | Same sale price | ' + deadline + ' |',
    '| **[Blaze VPS](' + url + ')** · AMD EPYC Milan | **$5.56/mo effective** · $200 upfront for 3 years | Same sale price | ' + deadline + ' |',
    '', '[Compare all nine plans](deals/rackvector/) · RackVector is affiliated with DealAtlas.'
  ].join('\n')
  return source.replace(/<!-- featured -->[^]*?<!-- \/featured -->/, () =>
    '<!-- featured -->\n' + featured + '\n<!-- /featured -->')
}

export function highlights(now) {
  if (now >= end) return '<nav><a href="deals/rackvector/">RackVector pricing archive</a></nav>'
  const card = (id, name, price, upfront) => `<a href="deals/rackvector/#${id}">
      <b>RackVector · ${name}</b><strong>${price}/mo effective</strong>
      <span>${upfront} upfront for 3 years</span><span>Renews at the sale price</span><small>${deadline}</small></a>`
  return `<aside class="exclusive" data-end="${end}">
    <h2>Featured: RackVector New Year Sale</h2>
    <div class="cards">
    ${card('spark-vps', 'Spark VPS', '$0.98', '$35.20')}
    ${card('blaze-vps', 'Blaze VPS', '$5.56', '$200')}
    </div>
    <small><a href="deals/rackvector/">Compare all nine plans →</a> RackVector is affiliated with DealAtlas.</small>
  </aside>`
}
