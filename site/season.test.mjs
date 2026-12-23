import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
import { boundary, rotate } from './season.mjs'

test('deadlines include the final minute in the published time zone', () => {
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
    assert.equal(active.includes('Featured Exclusive Deals'), state !== 'ended')
    assert.equal(active.includes('GPU & AI Infrastructure'), state !== 'ended')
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
