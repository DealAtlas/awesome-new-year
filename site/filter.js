const search = document.querySelector('input')
const category = document.querySelector('.tools select')
const when = document.querySelector('#when')
const reset = document.querySelector('#reset')
const statusBox = document.querySelector('body > [role=status]')
const sections = document.querySelectorAll('section')
document.querySelector('.tools').hidden = false

// Curate free access explicitly so bonuses bundled with a purchase never count.
const freePrograms = new Set(['linotype-bioplasm', 'aws-free-tier', 'azure-for-students', 'azure-free-account',
  'google-cloud-free-trial', 'oracle-cloud-free-tier', 'railway-free'])

function qualifies(row, now, mode = when.value) {
  const end = Number(row.dataset.end)
  const start = Number(row.dataset.start)
  if (end && now >= end) return false
  if (mode === 'saved') return saved.has(row.id)
  if (!mode) return true
  if (start > now || row.closest('section').dataset.category === 'upcoming') return false
  const price = row.querySelector('.price').textContent
  const groups=row.dataset.collections.split(' ')
  if (mode.startsWith('collection-')) return groups.includes(mode.slice(11))
  switch (mode) {
    case 'recent': return end > 0 && Number(row.dataset.added) <= now && now - Number(row.dataset.added) < 7 * 86400000
    case 'soon': return end > 0 && end - now <= 72 * 3600000
    case 'free': return freePrograms.has(row.id) || groups.includes('free-forever')
    case 'credits': return row.closest('section').dataset.category === 'ongoing-cloud-credits'
    case 'student': return row.closest('section').dataset.category === 'github-student-deals'
    case 'lifetime': return /\blifetime\b/i.test(price)
    case 'nocard': return /no (?:credit )?card required/i.test(row.querySelector('.terms').textContent)
    case 'once': return /once|lifetime/i.test(price)
    case 'cheap':
    case 'under10': {
      const first = cents(defaults.get(row.id)?.first)
      return end > 0 && first > 0 && first < (mode==='cheap' ? 2500 : 1000)
    }
  }
  return true
}

function filter() {
  const now = Date.now()
  const query = search.value.trim().toLowerCase()
  const featured = document.querySelector(".exclusive")
  if (featured) featured.hidden = !!(query || category.value || when.value || now >= Number(featured.dataset.end))
  const picks = document.querySelector('.picks')
  if (picks) {
    for (const card of picks.querySelectorAll('a')) card.hidden = now >= Number(card.dataset.end)
    picks.hidden = !!(query || category.value || when.value || !picks.querySelector('a:not([hidden])'))
  }
  pulse.hidden = !!(query || category.value || when.value)
  refresh()
  let total = 0
  for (const section of sections) {
    const matches = !category.value || category.value === section.dataset.category
    let count = 0
    for (const row of section.querySelectorAll('article')) {
      const text = row.dataset.search + ' ' + section.querySelector('h2').textContent.toLowerCase()
      row.hidden = !matches || !qualifies(row, now) || !query.split(/\s+/).every(word => text.includes(word))
      if (!row.hidden) count++
    }
    section.hidden = count === 0
    total += count
  }
  let label = total ? total + (total === 1 ? ' offer' : ' offers') : 'No matching offers'
  if (!total && when.value==='saved') label = 'No saved offers match. Use ☆ Save on a deal to keep it here.'
  const shortcut = when.value ? when.selectedOptions[0].textContent : ''
  document.querySelector('output').textContent = shortcut ? shortcut + ' · ' + label : label
  const notes = {
    free:'Free licences and selected free plans or trials. Check eligibility, usage limits and billing before activation.',
    under10:'Paid offers with a first invoice below US$10. Check the renewal price and full first-year cost.',
    lifetime:'Only offers explicitly listing a lifetime option. Check update rights and device limits.',
    nocard:'Providers explicitly offering a no-card option. Check usage limits and eligibility.',
    student:'Sign in through the GitHub Student Developer Pack to verify eligibility and activate each partner benefit.'
  }
  const note = document.querySelector('#free-note')
  note.hidden = !Object.hasOwn(notes,when.value)
  note.textContent = notes[when.value] || ''
  for (const a of document.querySelectorAll('.quick-links a[href^="#"], .lab a[href^="#type="]')) {
    if (a.hash === location.hash) a.setAttribute('aria-current', 'location')
    else a.removeAttribute('aria-current')
  }
  reset.hidden = !category.value && !query && !when.value
}

function restore() {
  const params = new URLSearchParams(location.hash.slice(1))
  when.value = params.get('type') || ''
  search.value = params.get('q') || ''
  category.value = params.get('category') || ''
  filter()
  if (params.has('compare')) {
    selected = [...new Set((params.get('compare') || '').split(',').filter(id => live(deals.get(id))))].slice(0,4)
    showComparison()
  } else if (dialog.open) dialog.close()
  const target = document.getElementById(location.hash.slice(1))
  if (target?.matches('article,#trending')) target.scrollIntoView()
  openBench(params)
  if (when.value && !search.value && !category.value && !dialog.open && !bench.open) {
    const results = document.querySelector('.summary')
    results.focus({preventScroll:true})
    results.scrollIntoView()
  }
}

function update() {
  const params = new URLSearchParams()
  if (when.value) params.set('type', when.value)
  if (search.value) params.set('q', search.value)
  if (category.value) params.set('category', category.value)
  history.replaceState(null, '', '#' + params)
  filter()
}

let timer
async function share(hash, box = statusBox) {
  const url = new URL(location.href)
  url.hash = hash
  try {
    await navigator.clipboard.writeText(url.href)
    track('copy_link')
    box.textContent = 'Link copied'
    box.hidden = false
    clearTimeout(timer)
    timer = setTimeout(() => { box.hidden = true }, 2000)
  } catch {
    prompt('Copy this link', url.href)
  }
}

search.addEventListener('input', update)
when.addEventListener('change', update)
category.addEventListener('change', update)
reset.onclick = () => {
  search.value = ''
  category.value = ''
  when.value = ''
  update()
  search.focus()
}
document.querySelector('#share').onclick = () => share(location.hash)
for (const button of document.querySelectorAll('.copy')) {
  button.onclick = () => share(button.closest('article').id)
}


function track(event) {
  window.dataLayer?.push({ event })
}
document.addEventListener('click', event => {
  const link = event.target.closest('a')
  if (link?.closest('article') && !link.matches('.estimate-link')) track(link.classList.contains('brandlink') ? 'brand_click' : 'seller_click')
  if (link?.matches('.submit-deal')) track('open_submission')
  if (link?.matches('.star-repo')) track('github_star_click')
  if (link?.matches('.quick-links a[href^="#"], .lab a[href^="#type="]') && link.hash === location.hash) restore()
})

const $ = selector => document.querySelector(selector)
const pulse = $('#pulse')
const dialog = $('#compare-dialog')
const deals = new Map([...document.querySelectorAll('article')].map(row => [row.id,row]))
const live = row => row && row.dataset.kind !== 'upcoming' && (!Number(row.dataset.end) || Number(row.dataset.end)>Date.now())
const titleOf = row => row.querySelector('.product a').textContent
const key = 'dealatlas:2027:saved'
let saved = new Set()
try { saved = new Set(JSON.parse(localStorage.getItem(key) || '[]').filter(id=>deals.has(id))) } catch {}
let selected = []
function element(tag, text) {
  const el = document.createElement(tag)
  el.textContent = text
  return el
}

for (const row of deals.values()) {
  const save = row.querySelector('.save')
  const compare = row.querySelector('.compare')
  row.dataset.search = [titleOf(row),row.dataset.specs,...['.price','.terms','.date'].map(cls=>row.querySelector(cls).textContent)].join(' ').toLowerCase()
  for (const button of [save,compare]) button.setAttribute('aria-label',button.textContent.slice(2)+' '+titleOf(row))
  row.querySelector('.actions').hidden = false
  save.onclick = () => {
    if (saved.has(row.id)) saved.delete(row.id)
    else saved.add(row.id)
    try { localStorage.setItem(key,JSON.stringify([...saved])) }
    catch { $('#shortcuts small').textContent = 'Saved for this tab only' }
    filter()
  }
  compare.hidden = !live(row)
  compare.onclick = () => toggleDeal(row.id)
}
$('#shortcuts').hidden = false
$('#saved').onclick = () => {
  search.value = category.value = ''
  when.value = when.value==='saved' ? '' : 'saved'
  update()
}

function toggleDeal(id) {
  if (selected.includes(id)) selected = selected.filter(value=>value!==id)
  else if (selected.length<4 && live(deals.get(id))) selected.push(id)
  refresh()
  if (dialog.open) showComparison()
}

function controls() {
  $('#saved').textContent = 'Saved (' + [...saved].filter(id=>!Number(deals.get(id).dataset.end) || Number(deals.get(id).dataset.end)>Date.now()).length + ')'
  $('#saved').setAttribute('aria-pressed',when.value==='saved')
  for (const [id,row] of deals) {
    const save = row.querySelector('.save')
    save.setAttribute('aria-pressed',saved.has(id))
    save.textContent = saved.has(id) ? '★ Saved' : '☆ Save'
    const compare = row.querySelector('.compare')
    compare.setAttribute('aria-pressed',selected.includes(id))
    compare.textContent = selected.includes(id) ? '✓ Added' : '+ Compare'
    compare.disabled = selected.length===4 && !selected.includes(id)
  }
  $('#tray').hidden = !selected.length
  $('#tray span').textContent = selected.length + ' of 4 selected'
  $('#review').textContent = selected.length===1 ? 'Add another' : 'Compare (' + selected.length + ')'
}

function showComparison() {
  const rows = selected.map(id=>deals.get(id))
  const add = $('#add')
  add.replaceChildren(new Option('Select a deal…',''))
  for (const row of [...deals.values()].filter(live).sort((a,b)=>titleOf(a).localeCompare(titleOf(b)))) {
    if (!selected.includes(row.id)) add.add(new Option(titleOf(row),row.id))
  }
  add.disabled = rows.length===4
  $('#link').disabled = rows.length<2
  $('#feedback').textContent = ''
  const matrix = $('#matrix')
  const table = element('table','')
  matrix.replaceChildren(table)
  if (!rows.length) matrix.textContent = 'Choose two to four active deals. Expired offers are excluded.'
  function line(label,content) {
    const tr = table.insertRow()
    const heading = element('th',label)
    heading.scope = 'row'
    tr.append(heading)
    for (const row of rows) {
      const cell = element(label==='Deal'?'th':'td','')
      cell.append(content(row))
      tr.append(cell)
    }
  }
  line('Deal', row=>{
    const box = element('div','')
    const remove = element('button','Remove')
    remove.onclick = ()=>toggleDeal(row.id)
    const seller = row.querySelector('.product a').cloneNode(true)
    seller.dataset.offer = row.id
    box.append(seller,document.createElement('br'),remove)
    return box
  })
  line('Price & discount',row=>row.querySelector('.price').cloneNode(true))
  line('12 months · USD',row=>{
    const box = element('div','')
    const plan = defaults.get(row.id)
    const estimate = annual(plan)
    box.append(element('strong',estimate ? money(estimate.cost) : 'Quote needed'))
    if (estimate) box.append(element('div',description(plan)))
    const edit = element('button','Calculate')
    edit.onclick = () => { dialog.close(); location.hash = 'calculator='+row.id }
    box.append(edit)
    return box
  })
  line('Product & specs',row=>row.dataset.specs)
  line('Terms & renewal',row=>row.querySelector('.terms').cloneNode(true))
  line('Deadline',row=>row.querySelector('.date').cloneNode(true))
  line('Full details',row=>row.querySelector('.brandlink').cloneNode(true))
  if (!dialog.open) dialog.showModal()
  if (rows.length>2) matrix.scrollLeft = matrix.scrollWidth
  if (location.hash.startsWith('#compare')) history.replaceState(null,'','#compare='+selected.join(','))
  controls()
}
$('#choose').onclick = $('#review').onclick = showComparison
$('#clear').onclick = () => { selected = []; controls() }
$('#add').onchange = e=>toggleDeal(e.target.value)
$('#close').onclick = ()=>dialog.close()
dialog.onclose = () => { if (location.hash.startsWith('#compare')) history.replaceState(null,'',location.pathname+location.search) }
$('#link').onclick = ()=>share('compare='+selected.join(','),$('#feedback'))

const api = 'https://dealatlas-trends.tuanthanhxp1901.workers.dev'
let period = 'day'
let ranks
const counted = new Set()
function recordClick(event) {
  if (!event.isTrusted || (event.type==='auxclick' && event.button!==1)) return
  const a = event.target.closest('a')
  if (!a || a.matches('.brandlink,.estimate-link')) return
  const row = a.closest('.product')?.closest('article') || deals.get(a.dataset.offer)
  if (!live(row) || row.dataset.kind!=='seasonal' || counted.has(row.id)) return
  counted.add(row.id)
  fetch(api+'/click?id='+row.id,{method:'POST',keepalive:true,credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{})
}
document.addEventListener('click',recordClick)
document.addEventListener('auxclick',recordClick)
for (const btn of document.querySelectorAll('[data-period]')) btn.onclick = ()=>{
  period = btn.dataset.period
  for (const b of document.querySelectorAll('[data-period]')) b.setAttribute('aria-pressed',b===btn)
  refresh()
}
function listing(selector,rows,detail,empty) {
  const box = $(selector)
  box.replaceChildren()
  if (!rows.length) box.textContent = empty
  const counts = new Map()
  for (const row of rows) {
    if (box.childElementCount === 3) break
    const brand = row.dataset.brand
    const count = counts.get(brand) || 0
    if (count >= 2) continue
    counts.set(brand, count + 1)
    const a = element('a',titleOf(row))
    a.href = '#'+row.id
    const item = element('div','')
    item.append(a,detail(row))
    box.append(item)
  }
}
function tick() {
  let expired = false
  for (const clock of document.querySelectorAll('time[data-until]')) {
    const seconds = Math.max(0,Math.ceil((clock.dataset.until-Date.now())/1000))
    if (!seconds && clock.textContent !== 'Ended') expired = true
    clock.textContent = seconds ? [Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':') : 'Ended'
  }
  if (expired) queueMicrotask(filter)
}
function refresh() {
  const size = selected.length
  selected = selected.filter(id=>live(deals.get(id)))
  if (dialog.open && size!==selected.length) showComparison()
  controls()
  const active = [...deals.values()].filter(row=>live(row) && row.dataset.kind==='seasonal')
  const recent = active.filter(row=>qualifies(row,Date.now(),'recent')).sort((a,b)=>b.dataset.added-a.dataset.added)
  listing('#latest',recent,row=>element('small',new Date(+row.dataset.added).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})),'No new deals this week.')
  const ending = active.filter(row=>qualifies(row,Date.now(),'soon')).sort((a,b)=>a.dataset.end-b.dataset.end)
  listing('#closing',ending,row=>{
    const clock = element('time','')
    clock.dataset.until = row.dataset.end
    return clock
  },'No deals expire in the next 72 hours.')
  for (const row of active) {
    if (!ending.includes(row) || row.querySelector('time')) continue
    const clock = element('time','')
    clock.dataset.until = row.dataset.end
    row.querySelector('.date').prepend(clock,document.createElement('br'))
  }
  tick()
  if (ranks) {
    const scores = new Map(ranks.map(r=>[r.id,r[period]]))
    listing('#popular',active.filter(row=>scores.get(row.id)>0).sort((a,b)=>scores.get(b.id)-scores.get(a.id)),
      row=>element('small',scores.get(row.id)+(scores.get(row.id)===1?' click':' clicks')),'No seller clicks yet for this period.')
  }
}
async function loadRanks() {
  try {
    const res = await fetch(api+'/trends',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8000)})
    if (!res.ok) throw Error()
    ranks = await res.json()
    refresh()
  } catch {
    ranks = null
    $('#popular').textContent = 'Rankings temporarily unavailable.'
  }
}
window.addEventListener('hashchange',restore)
loadRanks()
setInterval(loadRanks,300000)
setInterval(filter,60000)
setInterval(tick,1000)
