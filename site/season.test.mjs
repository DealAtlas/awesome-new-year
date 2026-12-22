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
