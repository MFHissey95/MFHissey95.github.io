document.documentElement.classList.add('js')
const button = document.querySelector('header button')
function menu(open) {
  button.setAttribute('aria-expanded',String(open))
  button.textContent = open ? 'Close ×' : 'Menu +'
}
button.onclick = () => menu(button.getAttribute('aria-expanded') !== 'true')
document.addEventListener('keydown', event => {
  if(event.key==='Escape' && button.getAttribute('aria-expanded')==='true'){
    menu(false)
    button.focus()
  }
})
