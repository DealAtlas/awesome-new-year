// Join the existing public totals to the current catalog without recording visits.
const json = async url => {
  const res = await fetch(url, {signal:AbortSignal.timeout(15000)})
  if (!res.ok) throw Error(url+' returned '+res.status)
  return res.json()
}
const [{offers}, clicks] = await Promise.all([
  json('https://dealatlas.github.io/awesome-new-year/deals.json'),
  json('https://dealatlas-trends.tuanthanhxp1901.workers.dev/trends')
])
const scores = new Map(clicks.map(x => [x.id, x]))
const groups = new Map()
for (const offer of offers) {
  if (offer.status !== 'seasonal' || Date.parse(offer.end) <= Date.now()) continue
  const row = groups.get(offer.category) || {category:offer.category, listings:0, day:0, week:0}
  row.listings++
  row.day += scores.get(offer.id)?.day || 0
  row.week += scores.get(offer.id)?.week || 0
  groups.set(offer.category, row)
}
console.table([...groups.values()].sort((a,b) => b.week-a.week))
