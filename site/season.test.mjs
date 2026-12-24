import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
import { boundary, rotate } from './season.mjs'

test('deadlines include the final minute in the published time zone', () => {
  assert.equal(boundary('Dec 25 · Gulf Standard Time'), Date.parse('2026-12-25T20:00Z'))
  assert.equal(boundary('Jan 14 · Warsaw time'), Date.parse('2027-01-14T23:00Z'))
  assert.equal(boundary('Dec 30 · Sydney time'), Date.parse('2026-12-30T13:00Z'))
  assert.equal(boundary('Jan 10 · 11:59 p.m. PT'), Date.parse('2027-01-11T08:00Z'))
})

test('scheduled and expired rows move once and retain source checks', () => {
  const source = readFileSync('README.md', 'utf8')
  const listingCount = text => text.match(/^\| \[.*?\]\(https:\/\//gm).length
  let current = source
  for (const day of ['2026-12-31', '2027-01-01', '2027-01-08', '2027-01-19']) {
    const now = Date.parse(day + 'T12:00Z')
    current = rotate(current, now)
    assert.equal(rotate(current, now), current)
    assert.equal(listingCount(current), listingCount(source))
  }
})

import { start, end, feature, detect, updateDetails } from './rackvector.mjs'

test('a live price requires a Starter order link and a matching price', () => {
  const card = '<article>$0.99 $53.60 <a href="/checkout/core-vps-pro-2?term=36&amp;offer=awesome-ny&amp;location=ams">Choose Starter</a></article>'
  assert.equal(detect(card), 'open')
  assert.equal(detect(card.replace('Choose Starter','Choose <!-- -->Starter')), 'open')
  assert.equal(detect(card.replace('$53.60','$59.00')), 'pending')
  assert.equal(detect('Campaign preview' + card), 'pending')
  assert.equal(detect('All 100 offers claimed'), 'closed')
  assert.equal(detect(''), 'pending')
})

test('preview, launch, stock changes and expiration keep campaign rows separate', () => {
  let source = readFileSync('README.md','utf8')
  if (source.includes('[Archive](#expired-offers)')) return
  for (const [state, time] of [['preview',start-1],['open',start],['pending',start+1],['open',start+2],['closed',start+3],['open',start+4],['open',Date.parse('2027-01-02')],['ended',end]]) {
    const render = md => rotate(feature(md, state), time)
    source = render(source)
    assert.equal(render(source), source)
    const active = source.split('## Expired offers')[0]
    assert.equal(active.match(/^\| \[RackVector Starter VPS\]/gm)?.length || 0, ['closed','ended'].includes(state) ? 0 : 1)
    assert.equal(active.includes('DealAtlas exclusives'), state !== 'ended')
    assert.equal(active.includes('\n## GPU & AI Infrastructure\n'), state !== 'ended')
    assert.equal(active.split('## Hosting and domains\n')[1]?.split('\n## ')[0].includes('RackVector Starter VPS') || false, state === 'open')
  }
  assert.match(updateDetails('> **AWESOME-NY** · Preview','ended'), /Offer ended/)
})

import { profiles, linkCategories, owner } from './profiles.mjs'
import { brands } from './brands.mjs'

test('each published product has one guide, including scheduled and archived offers', () => {
  let md = readFileSync('README.md','utf8')
  for (const date of ['2026-12-23','2026-12-28','2027-01-02','2027-01-19']) {
    const now = Date.parse(date + 'T05:00Z')
    md = linkCategories(rotate(md, now))
    assert.equal(linkCategories(md), md)
    const entries = profiles(md.split(/^## /m).slice(1))
    assert.equal(entries.length, brands.length)
    assert.equal(entries.flatMap(entry => entry.rows).length, md.match(/^\| \[.*?\]\(https:\/\//gm).length)
    for (const e of entries) {
      assert.ok(e.rows.length)
      for (const row of e.rows) assert.equal(owner(row.name).slug, e.slug)
    }
    if (date === '2027-01-19') {
      assert.equal(entries.find(e => e.slug === 'amd').statuses, 'Ongoing')
      assert.equal(entries.find(e => e.slug === 'namecheap').statuses, 'Archived')
    }
  }
})

import { overview, feeds, readmeTop } from './overview.mjs'

test('time windows exclude previews, credits and deals outside the exact cutoffs', () => {
  const now = Date.parse('2026-12-25T00:00:00Z')
  const hour = 3600000
  const offer = { name:'A & B', id:'ab', price:'$1', terms:'Use <code>', checked:'Listed', status:'seasonal',
    category:'Hosting and domains', categoryId:'hosting-and-domains', brand:'a', added:now-1, end:now+72*hour }
  const data = [offer, {...offer, name:'older', added:now-168*hour,end:offer.end+1},
    {...offer,status:'upcoming'}, {...offer,status:'ongoing',end:0}]
  const view = overview(data, now)
  assert.deepEqual(view.recent, [offer])
  assert.deepEqual(view.closing, [offer])
  const {rss,json} = feeds(data,view,'https://example.org/')
  assert.equal(JSON.parse(json).offers.length,4)
  assert.equal(rss.match(/<item>/g).length,2)
  assert.ok(rss.includes('A &amp; B') && rss.includes('&lt;code&gt;'))
  const header = '<!-- featured -->\n<!-- /featured -->'
  const readme = readmeTop(header, data, [], view, false)
  assert.match(readme,/### Ending soon/)
  assert.match(readme,/Upcoming deals/)
  const closed = readmeTop(header, [], [], overview([],now), true)
  assert.match(closed,/Archive/)
  assert.doesNotMatch(closed,/### Ending soon|### Recently added|Upcoming deals|### Editor/)
})

import { kitText } from './sharing.mjs'

test('brand badges point to the correct listing and templates respect offer status', () => {
  const base = 'https://example.org/directory/'
  const md = readFileSync('README.md','utf8')
  for (const b of profiles(md.split(/^## /m).slice(1))) {
    const kit = kitText(b,base)
    const url = base + 'deals/' + b.slug + '/'
    assert.ok(kit.html.includes('href="'+url+'"'))
    assert.ok(kit.markdown.endsWith(']('+url+')'))
    assert.ok(kit.social.endsWith(url))
    assert.ok(kit.announcement.endsWith(url))
    assert.ok(kit.social.includes(kit.url))
  }
  const b = {slug:'demo',name:'Demo',rows:[{status:'Upcoming',name:'Plan',values:['Plan','**$10** once','Jan 1 to Jan 3','Listed']}]}
  assert.match(kitText(b,base).announcement,/Scheduled for Jan 1 to Jan 3\n\$10 once/)
  b.rows[0].status='Archived'
  assert.match(kitText(b,base).announcement,/window has closed/)
  assert.doesNotMatch(kitText(b,base).announcement,/\$10/)
})

import {annual,quote} from './pricing.mjs'
test('first-year cash cost distinguishes introductory, prepaid and unknown quotes',()=>{
  const cost=(price,terms='')=>annual(quote('sample',price,terms))
  assert.equal(cost('$1 first month, then $11.99/mo').cost,13289)
  assert.equal(cost('$1 first month','Then $13.39/mo.').cost,14829)
  assert.equal(cost('$0.99/mo effective · $53.60 upfront for 54 months').cost,5360)
  assert.equal(cost('$7.99 once, down from $29').savings,2101)
  for (const price of ['50% off','$500 off the first year','$7.97/hr','$200 credit','From $15/mo']) assert.equal(cost(price),null)
  assert.deepEqual(annual({first:'2.50',next:'10',months:3,qty:2,base:'120'}),{cost:19500,upfront:500,savings:4500})
  assert.deepEqual(annual({first:'8',months:0,qty:2,base:'120'}),{cost:19200,upfront:1600,savings:4800})
  assert.equal(annual({first:0,months:1,next:'',qty:1}),null)
  assert.equal(annual({first:'5',months:12,qty:0}),null)
})

test('feeds preserve checkout scope and picks exclude promotional partners', () => {
  const row = {name:'PaneFlow',brand:'rackvector',price:'$24/year or $48',terms:'Public offer',source:'https://example.com/',
    status:'seasonal',checked:'Checkout checked Dec 23, 2026 · quantity 1',checkedAt:Date.UTC(2026,11,23),added:1}
  const data = [row,{...row,brand:'other',checked:'Listed Dec 23, 2026'}]
  const view = overview(data,Date.now())
  assert.deepEqual(view.picks.map(p=>p.brand),['other'])
  const {rss,json}=feeds(data,view,'https://example.org/')
  const [a,b]=JSON.parse(json).offers
  assert.equal(a.reviewedOn,'2026-12-23')
  assert.equal(a.reviewLevel,'checkout_checked')
  assert.equal(b.reviewLevel,'published_terms')
  assert.match(rss,/quantity 1 Source:/)
})

import { memberships, collections, standing } from './collections.mjs'

test('collections keep trials and student benefits separate from ongoing free plans', () => {
  const now = Date.UTC(2026, 11, 24)
  const plan = {category:'AI coding assistants',status:'ongoing',price:'Free'}
  assert.deepEqual(memberships(plan,now), ['ai-coding','free-ai','free-forever'])
  for (const category of ['Startup programs','GitHub Student Deals','Ongoing cloud credits']) {
    assert.ok(!memberships({...plan,category},now).includes('free-forever'))
  }
  assert.deepEqual(memberships({...plan,status:'upcoming'},now),[])
  assert.deepEqual(memberships({...plan,end:now},now),[])
  assert.equal(new Set(collections.map(c=>c.slug)).size,collections.length)
})

test('regional offers close on time and standing sections survive season rotation', () => {
  assert.equal(boundary('Dec 30 · 11:59 p.m. GMT+6'), Date.parse('2026-12-30T18:00Z'))
  assert.equal(boundary('Jan 3 · 08:59 CET'), Date.parse('2027-01-03T08:00Z'))
  assert.equal(boundary('Jan 7 · 10:59 ET'), Date.parse('2027-01-07T16:00Z'))
  const sections = [...standing.keys()].map(name=>'## '+name+'\n\n| [Plan](https://example.com/) | Free | Terms | Listed |\n\n').join('')
  assert.equal(rotate(sections,Date.UTC(2027,1,1)),sections)
})
