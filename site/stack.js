// Catalog prices and local estimates are kept separate. Linked stacks never
// overwrite the recipient's saved work until they choose to import them.
const defaults = new Map([...deals].map(([id,row])=>[id,quote(id,
  row.querySelector('.price').textContent,row.querySelector('.terms').textContent)]))
const money = value => (value/100).toLocaleString('en-US',{style:'currency',currency:'USD'})
const description = p => p.months===0 ? '12 × '+money(cents(p.first))+' per unit' : p.months===12 ? 'One payment · '+p.qty+' unit(s)' :
  p.months+' × '+money(cents(p.first))+' + '+(12-p.months)+' × '+money(cents(p.next))+' per unit'
const bench = $('#workbench')
const space = $('#workspace')
const note = $('#bench-message')
const stackKey = 'dealatlas:2027:stack'
const starter = ['github-free','cloudflare-pages','neon-free','railway-free']
const limit = 20
let mode, working
function fromIds(ids) {
  return new Map(ids.filter(id=>live(deals.get(id))).slice(0,limit).map(id=>[id,{...defaults.get(id)}]))
}
function decodeStack(text) {
  const result = new Map()
  for (const entry of text.split(',').slice(0,limit)) {
    const [id,first,next,m,q,base] = entry.split('~')
    if (!live(deals.get(id))) continue
    const plan = {first,next,months:Number(m),qty:Number(q),base}
    const ok = annual(plan) && [first,next,base].every(v=>v==='' || cents(v)!==null)
    result.set(id,ok ? plan : {...defaults.get(id)})
  }
  return result
}
function encodeStack(rows) {
  return [...rows].map(([id,p])=>annual(p) ? [id,p.first,p.next,p.months,p.qty,p.base].join('~') : id).join(',')
}
let stack = new Map()
try { stack = decodeStack(localStorage.getItem(stackKey)||'') } catch {}
function persist() {
  try { localStorage.setItem(stackKey,encodeStack(stack)) }
  catch { note.textContent='Storage unavailable. Changes last only in this tab.' }
  $('.lab .primary').textContent='My stack ('+stack.size+')'
  for (const [id,row] of deals) {
    const button=row.querySelector('.stack-button')
    if (!button) continue
    button.textContent=stack.has(id)?'✓ In stack':'+ Stack'
    button.setAttribute('aria-pressed',stack.has(id))
  }
}
function setPlan(id,plan) {
  if (!stack.has(id) && stack.size>=limit) return false
  stack.set(id,{...plan})
  persist()
  return true
}
function summaryTotals() {
  let total=0, upfront=0, delta=0, missing=0, unpriced=0
  for (const [id,p] of working) {
    const result=annual(p)
    if (!result) unpriced++
    else {
      total+=result.cost
      upfront+=result.upfront
      if (result.savings===null) missing++
      else delta+=result.savings
    }
    const caption=space.querySelector('[data-cost="'+id+'"]')
    if (caption) caption.textContent=result ? money(result.cost)+' / year one' : 'Enter a quote'
  }
  const metrics=$('#totals')
  metrics.replaceChildren()
  metrics.hidden=!working.size
  for (const [title,value] of [
    ['First payment',unpriced?'Incomplete':money(upfront)],
    ['12 months',unpriced?'Incomplete':money(total)],
    mode==='starter'?['Free tools',String(working.size)]:[delta<0?'Extra cost':'You save',unpriced||missing?'Add baseline':money(Math.abs(delta))]
  ]) {
    const item=element('div','')
    item.append(element('small',title),element('strong',value))
    metrics.append(item)
  }
  const message = unpriced ? 'Missing prices prevent a complete total. Only the offer ID is saved or shared for incomplete items.' :
    missing && mode!=='starter' ? 'Enter your usual annual cost per unit to see total savings.' : ''
  $('#bench-note').textContent=[message,'USD before tax. Full prepayments count in year one. Usage, add-ons and overages are excluded. Shared links include prices, quantities and baselines. Estimates are editable and may differ from current offers.'].join(' ')
  $('#copy-stack').disabled=!working.size
  $('#use-stack').disabled=!working.size
  if (mode==='stack') persist()
}
function editable(id,p) {
  const row=deals.get(id)
  const card=element('div','')
  card.className='estimate'
  const head=element('div','')
  head.className='line'
  const name=element('a',row ? titleOf(row) : 'Custom estimate')
  if (row) name.href=row.querySelector('.brandlink').href
  const caption=element('strong','')
  caption.dataset.cost=id
  head.append(name,caption)
  if (mode==='stack'||mode==='shared') {
    const remove=element('button','Remove')
    remove.onclick=()=>{working.delete(id);renderBench()}
    head.append(remove)
  }
  card.append(head)
  if (row) card.append(element('small',row.querySelector('.price').textContent+' · '+row.querySelector('.terms').textContent))
  const details=element('details','')
  details.open=mode==='calculator'||!annual(p)||mode==='shared'
  details.append(element('summary','Edit billing & savings'))
  const grid=element('div','')
  grid.className='quote-grid'
  const schedule=element('select','')
  schedule.add(new Option('One payment / prepaid',12))
  schedule.add(new Option('Flat monthly rate',0))
  for (let i=1;i<12;i++) schedule.add(new Option(i+' intro month'+(i===1?'':'s'),i))
  schedule.value=p.months
  const billing=element('label','Billing')
  billing.append(schedule)
  grid.append(billing)
  function field(key,label,quantity=false) {
    const box=element('label',label)
    const input=element('input','')
    input.type='number'
    input.min=quantity?'1':'0'
    input.max=quantity?'999':'9999999.99'
    input.step=quantity?'1':'0.01'
    input.inputMode=quantity?'numeric':'decimal'
    input.value=p[key]
    input.placeholder=quantity?'1':'USD'
    input.oninput=()=>{
      p[key]=quantity?Number(input.value):input.value
      summaryTotals()
    }
    box.append(input)
    grid.append(box)
    return box
  }
  const first=field('first','Upfront')
  const renewal=field('next','Then per month')
  field('qty','Units / seats',true)
  field('base','Usual 12 months / unit')
  function sync() {
    first.firstChild.textContent=p.months===12?'Total upfront / unit':p.months===0?'Monthly / unit':'Intro / month'
    renewal.hidden=p.months===12||p.months===0
  }
  schedule.onchange=()=>{p.months=Number(schedule.value);sync();summaryTotals()}
  sync()
  details.append(grid)
  card.append(details)
  return card
}
function renderBench() {
  const calc=mode==='calculator'
  const votes=mode==='votes'
  note.textContent=''
  $('#bench-title').textContent=({starter:'Free developer stack',calculator:'Savings calculator',shared:'Shared stack',stack:'My stack',votes:'Community votes'})[mode]
  $('#explain').textContent=({
    starter:'Ship a small app for $0 within free limits. Start with source control, frontend hosting, Postgres and a backend.',
    stack:'Add up to 20 offers. Your changes stay in this browser. A copied link includes prices, quantities and your cost baselines.',
    shared:'These are estimates from a shared link. Review them, then merge them into your stack to keep a copy.',
    calculator:'Compare the first 12 months against what you usually pay.',
    votes:'One reversible upvote per browser and offer. Click ▲ beside any live deal to vote. These totals are separate from seller clicks.'
  })[mode]
  space.replaceChildren()
  $('#picker').hidden=votes||mode==='starter'
  $('#bench-actions').hidden=votes
  $('#use-stack').hidden=votes||mode==='stack'||working.has('')
  $('#use-stack').textContent=calc?'Add to my stack':'Merge into my stack'
  $('#copy-stack').hidden=calc
  $('#reset-stack').hidden=mode==='starter'
  $('#bench-note').hidden=votes
  $('#totals').hidden=votes
  if (votes) return showLeaders()
  const select=$('#pick-deal')
  select.parentNode.firstChild.textContent=calc?'Choose pricing':'Add a deal'
  select.replaceChildren(new Option(calc?'Custom estimate':'Choose an offer…',''))
  for (const row of [...deals.values()].filter(live).sort((a,b)=>titleOf(a).localeCompare(titleOf(b)))) {
    if (calc||!working.has(row.id)) select.add(new Option(titleOf(row),row.id))
  }
  if (calc) select.value=[...working.keys()][0]
  select.disabled=working.size>=limit
  if (!working.size) space.append(element('p','Pick a deal above or use + Stack on a listing.'))
  for (const [id,p] of working) space.append(editable(id,p))
  summaryTotals()
}
function openBench(params) {
  const kind=['stack','starter','calculator','votes'].find(k=>params.has(k))
  if (!kind || dialog.open) { if(bench.open) bench.close();return }
  for (const id of stack.keys()) if (!live(deals.get(id))) stack.delete(id)
  mode=kind==='stack' && params.get(kind)?'shared':kind
  if (mode==='stack') working=stack
  if (mode==='shared') working=decodeStack(params.get('stack'))
  if (mode==='starter') working=fromIds(starter)
  if (mode==='calculator') {
    working=fromIds([params.get(kind)])
    if (!working.size) working=new Map([['',{first:'',months:12,qty:1,base:'',next:''}]])
  }
  if (!bench.open) bench.showModal()
  renderBench()
  if (mode==='shared' && working.size!==params.get('stack').split(',').length)
    note.textContent='Some entries expired, were duplicated or are unavailable.'
}
$('#pick-deal').onchange=e=>{
  const id=e.target.value
  if (mode==='calculator') working.clear()
  if (id) working.set(id,{...defaults.get(id)})
  else if(mode==='calculator') working.set('',quote('','',''))
  renderBench()
}
$('#reset-stack').onclick=()=>{
  for (const id of working.keys()) working.set(id,{...(defaults.get(id)||quote('','',''))})
  renderBench()
}
$('#copy-stack').onclick=()=>share('stack='+encodeStack(working),note)
$('#use-stack').onclick=()=>{
  if (working.has('')) {note.textContent='Choose a listed offer to add it to your stack.';return}
  if (new Set([...stack.keys(),...working.keys()]).size>limit) {note.textContent='Your stack can hold 20 deals.';return}
  for (const [id,p] of working) stack.set(id,{...p})
  persist()
  location.hash='stack'
}
$('#bench-close').onclick=()=>bench.close()
bench.onclose=()=>{
  if (!bench.open && /^#(starter|calculator|votes|stack)(=|$)/.test(location.hash))
    history.replaceState(null,'',location.pathname+location.search)
}

// Votes use a random key per browser and deal. Share links never include it.
let voteTotals=null, votesLoading=true, voteRevision=0
const votesKey='dealatlas:2027:votes'
let votesStored={}
try { votesStored=JSON.parse(localStorage.getItem(votesKey)||'{}')||{} } catch {}
function showLeaders() {
  space.replaceChildren()
  if (!voteTotals) {space.textContent=votesLoading?'Loading community votes…':'Community totals unavailable. Try again later.';return}
  const leaders=[...deals.values()].filter(r=>live(r)&&voteTotals.get(r.id)>0)
    .sort((a,b)=>voteTotals.get(b.id)-voteTotals.get(a.id)||titleOf(a).localeCompare(titleOf(b)))
  if (!leaders.length) space.textContent='No votes yet. Choose a deal in the directory to cast the first one.'
  for(const row of leaders) {
    const line=element('div','')
    line.className='line estimate'
    const a=element('a',titleOf(row))
    a.href='#'+row.id
    const n=voteTotals.get(row.id)
    line.append(a,element('strong',n+(n===1?' vote':' votes')))
    space.append(line)
  }
}
function drawVote(btn,id) {
  const active=!!votesStored[id]?.on
  btn.textContent='▲ '+(voteTotals ? voteTotals.get(id)||0 : 'Vote')
  btn.setAttribute('aria-pressed',active)
  btn.setAttribute('aria-label',(active?'Undo vote for ':'Vote for ')+titleOf(deals.get(id)))
  btn.title=active?'Undo your vote':'Upvote this deal'
}
async function loadVotes() {
  const revision=voteRevision
  try {
    const res=await fetch(api+'/votes',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8000)})
    if(!res.ok) return
    const totals=await res.json()
    if (revision!==voteRevision) return
    voteTotals=new Map(totals.map(r=>[r.id,r.total]))
    for (const btn of document.querySelectorAll('.vote')) drawVote(btn,btn.closest('article').id)
  } catch {} finally {
    votesLoading=false
    if(bench.open&&mode==='votes') showLeaders()
  }
}
function notice(text) {
  statusBox.textContent=text
  statusBox.hidden=false
  clearTimeout(timer)
  timer=setTimeout(()=>statusBox.hidden=true,3500)
}
async function vote(btn,id) {
  btn.disabled=true
  try {
    votesStored=JSON.parse(localStorage.getItem(votesKey)||'{}')||{}
    const item=votesStored[id] ||= {token:crypto.randomUUID(),on:false}
    localStorage.setItem(votesKey,JSON.stringify(votesStored))
    const res=await fetch(api+'/vote?id='+id,{method:'POST',body:item.token+':'+(item.on?0:1),credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8000)})
    if(!res.ok) { notice(res.status===429?'Too many votes. Try again in a minute.':'Vote unavailable. Please try later.');return }
    const result=await res.json()
    voteRevision++
    item.on=!item.on
    localStorage.setItem(votesKey,JSON.stringify(votesStored))
    if (!voteTotals) voteTotals=new Map()
    voteTotals.set(id,result.total)
    drawVote(btn,id)
    notice(item.on?'Vote counted':'Vote removed')
  } catch {notice('Could not save vote. Check your connection and browser storage.')}
  finally {btn.disabled=false}
}
for (const [id,row] of deals) {
  if (!live(row)) continue
  const bar=row.querySelector('.actions')
  const add=element('button','+ Stack')
  add.className='stack-button'
  add.title='Add to stack or view your stack'
  add.onclick=()=>{
    if (stack.has(id)) {location.hash='stack';return}
    if (!setPlan(id,defaults.get(id))) return notice('Your stack can hold 20 offers.')
    notice('Added to your stack')
  }
  const up=element('button','')
  up.className='vote'
  drawVote(up,id)
  up.onclick=()=>vote(up,id)
  bar.append(add,up)
  const estimate=annual(defaults.get(id))
  const estimateLink=element('a',estimate?money(estimate.cost)+' first year →':'Estimate 12 months →')
  estimateLink.className='estimate-link'
  estimateLink.href='#calculator='+id
  row.querySelector('.product').append(estimateLink)
}
$('.lab').hidden=false
persist()
restore()
loadVotes()
setInterval(loadVotes,300000)
