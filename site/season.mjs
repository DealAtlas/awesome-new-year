import { standing } from './collections.mjs'

const offsets = { 'GMT+6': 6, CET: 1, 'Sydney time': 11, 'India time': 5.5, 'Amsterdam time': 1, 'Warsaw time': 1, 'Gulf Standard Time': 4, PT: -8, ET: -5, UTC: 0 }

// The season spans two calendar years. Unknown zones use UTC for directory rotation.
export function boundary(label, opening = false) {
  const match = label.trim().match(/^(Dec|Jan) (\d+)(?: · (?:(\d+):(\d+) (p\.m\. )?)?(.+))?$/)
  if (!match) throw Error('Invalid deal date ' + label)
  const [, month, day, hour, minute, pm, zone = 'UTC'] = match
  if (!Object.hasOwn(offsets, zone)) throw Error('Unknown zone ' + zone)
  const start = Date.UTC(2026, month === 'Dec' ? 11 : 12, Number(day))
  const minutes = hour ? (Number(hour) + (pm ? 12 : 0)) * 60 + Number(minute) + (opening ? 0 : 1)
    : opening ? 0 : 1440
  return start + (minutes - offsets[zone] * 60) * 60000
}

export function rotate(markdown, now) {
  const [first, ...parts] = markdown.split(/^## /m)
  const expired = []
  const launched = []
  const sections = parts.map(part => {
    const name = part.split('\n')[0]
    if (name==='Submit a deal' || standing.has(name)) return part
    const lines = part.split('\n')
    const rows = lines.filter(line => line.startsWith('| ['))
    const active = rows.filter(line => {
      const fields = line.split('|')
      const label = fields.at(-3).trim().split(' to ').at(-1)
      if (name !== 'Expired offers' && boundary(label) > now) {
        if (name !== 'Upcoming' || line.includes('https://rackvector.com/awesome-ny')) return true
        const opening = fields[3].trim().split(' to ')[0]
        if (boundary(opening, true) > now) return true
        fields.splice(3, 1, ' Direct web checkout ', ' ' + label + ' ')
        launched.push(fields.join('|'))
        return false
      }
      if (fields.length === 6) fields.splice(3, 0, ' Scheduled offer ')
      expired.push(fields.join('|'))
      return false
    })
    if (!active.length) return ''
    return lines.filter(line => !rows.includes(line) || active.includes(line)).join('\n')
  })
  if (launched.length) {
    const index = sections.findIndex(section => section.startsWith('Business and productivity\n'))
    if (index < 0) throw Error('Choose a live category for scheduled offers')
    sections[index] = sections[index].replace('| [', launched.join('\n') + '\n| [')
    return rotate(first + sections.filter(Boolean).map(section => '## ' + section).join('') +
      (expired.length ? '## Expired offers\n' + expired.join('\n') + '\n' : ''), now)
  }
  if (expired.length) {
    sections.push('Expired offers\n\n| Product | Previous offer | Terms | Ended | Source check |\n| --- | --- | --- | --- | --- |\n' + expired.join('\n') + '\n')
  }
  return first + sections.filter(Boolean).map(section => '## ' + section).join('')
}
