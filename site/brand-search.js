const field = document.querySelector('#brand-filter')
const results = document.querySelector('#brand-count')
const rows = [...document.querySelectorAll('.brands tbody tr')]
function update() {
  const words = field.value.toLowerCase().trim().split(/\s+/)
  let count = 0
  for (const row of rows) {
    row.hidden = !words.every(word => row.textContent.toLowerCase().includes(word))
    if (!row.hidden) count++
  }
  results.textContent = count ? count + (count === 1 ? ' brand' : ' brands') : 'No match. Try a shorter product name.'
}
field.parentElement.hidden = false
field.addEventListener('input', update)
update()
