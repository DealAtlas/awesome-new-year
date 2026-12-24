// Dollar inputs, integer cents for arithmetic. Blank values mean unknown.
export function cents(value) {
  const text = String(value ?? '')
  if (!/^\d{1,7}(?:\.\d{1,2})?$/.test(text)) return null
  return Math.round(Number(text)*100)
}
export function annual(plan) {
  const first = cents(plan.first)
  const next = cents(plan.next)
  const base = cents(plan.base)
  const qty = Number(plan.qty)
  const months = Number(plan.months)
  if (first === null || !Number.isInteger(qty) || qty < 1 || qty > 999 ||
      !Number.isInteger(months) || plan.months === "" || plan.months == null || months < 0 || months > 12 ||
      (months > 0 && months < 12 && next === null)) return null
  // 12 means a single invoice covering at least one year. Zero means flat monthly billing. Other values
  // represent the number of discounted monthly invoices before renewal.
  const cost = (months === 12 ? first : months === 0 ? first*12 : first*months + next*(12-months))*qty
  return {cost, upfront:first*qty, savings:base===null ? null : base*qty-cost}
}
export function quote(id,price,terms) {
  const plan = {first:'', next:'', months:12, qty:1, base:''}
  const monthly = (price+' '+terms).match(/\$([\d.]+) (?:for the )?first month[.,]?\s*then \$([\d.]+)\/mo/i)
  if (id!=='railway-free' && /credit|\d,\d{3}/i.test(price)) return plan
  const initial = price.match(/\$([\d.]+) upfront/) || price.match(/^(?:From )?\$([\d.]+)(?= |,|$)/)
  const regular = price.match(/down from \$(\d+(?:\.\d+)?)/)
  if (monthly) {
    plan.first = monthly[1]
    plan.next = monthly[2]
    plan.months = 1
    plan.base = (cents(plan.next)*12/100).toFixed(2)
  } else if (id==='ownwebservers' && price.includes('$4.50, then $9/mo')) {
    Object.assign(plan,{first:'4.50',next:'9',months:1,base:'108'})
  } else if (/^Free\b/i.test(price) || ['railway-free','tech-student-domain'].includes(id)) {
    if (id!=='frontend-masters-student') plan.first='0'
  } else if (initial && !/credit|\boff\b|\/hr|\/mo/i.test(price.replace(/^[^·]+· (?=\$[\d.]+ upfront)/,'')) &&
      /once|upfront|first year|one year|year one|18 months|per style|down from|or £/.test(price)) {
    plan.first=initial[1]
    if (regular) plan.base=regular[1]
    if (id==='t0ggles' && price.includes('then $60')) plan.base='60'
  }
  return plan
}
