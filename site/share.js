for (const button of document.querySelectorAll('#share-kit [data-copy]')) {
  button.hidden = false
  button.onclick = async () => {
    const field = document.getElementById(button.dataset.copy)
    const notice = document.querySelector('.kit-notice')
    try {
      await navigator.clipboard.writeText(field.value)
      const label = button.textContent
      button.disabled = true
      button.textContent = 'Copied ✓'
      notice.textContent = field.labels[0].textContent+' copied'
      setTimeout(()=>{ button.textContent=label; button.disabled=false },1800)
    } catch {
      field.focus()
      field.select()
      notice.textContent = 'Text selected. Press Ctrl+C or ⌘C to copy.'
    }
  }
}
