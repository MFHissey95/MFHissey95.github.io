document.documentElement.classList.add('js')
const buttons = document.querySelectorAll('header button')
function setOpen(button, open) {
  button.setAttribute('aria-expanded', String(open))
  button.textContent = open ? 'Close ×' : 'Menu +'
}
buttons.forEach(button => {
  button.onclick = () => setOpen(button, button.getAttribute('aria-expanded') !== 'true')
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') buttons.forEach(button => {
    if (button.getAttribute('aria-expanded') === 'true') {
      setOpen(button, false)
      button.focus()
    }
  })
})

// Keep native mail on touch devices and when JavaScript is disabled.
document.querySelectorAll('.portrait-mail').forEach(link => {
  const nativeMail = link.href
  const desktop = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 681px)')
  const options = link.nextElementSibling
  function updatePortrait() {
    link.href = desktop.matches ? link.dataset.gmail : nativeMail
    link.target = desktop.matches ? '_blank' : '_self'
    link.rel = 'noopener noreferrer'
    link.title = desktop.matches ? 'Email Michael Hissey in Gmail' : 'Email Michael Hissey'
    link.setAttribute('aria-label', link.title)
    options.hidden = true
  }
  updatePortrait()
  desktop.addEventListener('change', updatePortrait)
  link.addEventListener('click', () => { options.hidden = !desktop.matches })
})
