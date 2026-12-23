const search = document.querySelector('input')
const category = document.querySelector('select')
const when = document.querySelector('#when')
const reset = document.querySelector('#reset')
const statusBox = document.querySelector('[role=status]')
const sections = document.querySelectorAll('section')
document.querySelector('.tools').hidden = false

function qualifies(row, now) {
  const end = Number(row.dataset.end)
  const start = Number(row.dataset.start)
  if (end && now >= end) return false
  if (!when.value) return true
  if (start > now || row.closest('section').dataset.category === 'upcoming') return false
  const price = row.querySelector('.price').textContent
  switch (when.value) {
    case 'recent': return end > 0 && Number(row.dataset.added) <= now && now - Number(row.dataset.added) < 7 * 86400000
    case 'soon': return end > 0 && end - now <= 72 * 3600000
    case 'credits': return !end
    case 'once': return /once|lifetime/i.test(price)
    case 'cheap': {
      const usd = price.match(/^(?:From )?\$([\d.]+)/)
      return usd && Number(usd[1]) < 25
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
  let total = 0
  for (const section of sections) {
    const matches = !category.value || category.value === section.dataset.category
    let count = 0
    for (const row of section.querySelectorAll('article')) {
      const text = row.textContent.toLowerCase() + ' ' + section.querySelector('h2').textContent.toLowerCase()
      row.hidden = !matches || !qualifies(row, now) || !query.split(/\s+/).every(word => text.includes(word))
      if (!row.hidden) count++
    }
    section.hidden = count === 0
    total += count
  }
  document.querySelector('output').textContent = total ? total + (total === 1 ? ' offer' : ' offers') : 'No matching offers'
  reset.hidden = !category.value && !query && !when.value
}

function restore() {
  const params = new URLSearchParams(location.hash.slice(1))
  when.value = params.get('type') || ''
  search.value = params.get('q') || ''
  category.value = params.get('category') || ''
  filter()
  const target = document.getElementById(location.hash.slice(1))
  if (target?.matches('article')) target.scrollIntoView()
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
async function share(hash) {
  const url = new URL(location.href)
  url.hash = hash
  try {
    await navigator.clipboard.writeText(url.href)
    track('copy_link')
    statusBox.textContent = 'Link copied'
    statusBox.hidden = false
    clearTimeout(timer)
    timer = setTimeout(() => { statusBox.hidden = true }, 2000)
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
window.addEventListener('hashchange', restore)
restore()

function track(event) {
  window.dataLayer?.push({ event })
}
document.addEventListener('click', event => {
  const link = event.target.closest('a')
  if (link?.closest('article')) track(link.classList.contains('brandlink') ? 'brand_click' : 'seller_click')
  if (link?.href.includes('/issues/new/')) track('open_submission')
})
setInterval(filter, 60000)
