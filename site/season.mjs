const offsets = { 'Sydney time': 11, 'India time': 5.5, 'Amsterdam time': 1, PT: -8, ET: -5, UTC: 0 }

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
  let intro = first
  let count = 0
  const expired = []
  const headings = []
  const launched = []
  const sections = parts.map(part => {
    const name = part.split('\n')[0]
    if (['Submit a deal', 'Ongoing cloud credits'].includes(name)) return part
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
    if (name !== 'Upcoming') {
      count += active.length
      headings.push(`[${name} (${active.length})](#${name.toLowerCase().replaceAll('&', '').replaceAll(' ', '-')})`)
    }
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
    if (!intro.includes('(#expired-offers)')) intro = intro.replace('[GPU credits]', '[Archive](#expired-offers) · [GPU credits]')
  }
  if (!sections.some(s => s.startsWith('Upcoming\n'))) intro = intro.replace('[Upcoming deals](#upcoming) · ', '')
  intro = intro.replace(/\d+ seasonal deals/, count + ' seasonal deals')
    .replace(/### Browse by category\n\n.*\n/, '### Browse by category\n\n' + (headings.join(' · ') || 'The seasonal sale has closed. Browse the archive below.') + '\n')
  if (expired.length) intro = intro.replace(/### Three ways[\s\S]*?(?=\*\*2027 edition)/, '')
  return intro + sections.filter(Boolean).map(section => '## ' + section).join('')
}
