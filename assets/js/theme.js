const themeButton = document.getElementById('theme-button')
const lightTheme = 'light-theme'
const selectedTheme = localStorage.getItem('selected-theme')

// Aplica o tema salvo
if (selectedTheme) {
  document.body.classList[selectedTheme === 'light' ? 'add' : 'remove'](lightTheme)
}

// Alterna o tema ao clicar
themeButton.addEventListener('click', () => {
  document.body.classList.toggle(lightTheme)
  const currentTheme = document.body.classList.contains(lightTheme) ? 'light' : 'dark'
  localStorage.setItem('selected-theme', currentTheme)
})