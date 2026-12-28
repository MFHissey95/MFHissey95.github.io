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
