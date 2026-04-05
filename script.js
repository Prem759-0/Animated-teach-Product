// Tailwind CDN config
document.addEventListener('DOMContentLoaded', () => {
  return {
    config(userConfig = {}) {
      return {
        content: [],
        theme: {
          extend: {
            colors: {
              primary: '#22d3ee'
            }
          }
        },
        plugins: []
      }
    },
    theme: {
      extend: {}
    }
  }
})

// Mobile menu toggle
function toggleMobile() {
  const nav = document.querySelector('nav')
  nav.classList.toggle('!bg-zinc-900')
  alert("Mobile menu would open here ✨ (you can extend this easily)")
}

// Smooth scroll + header shrink on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav')
  if (window.scrollY > 100) {
    nav.classList.add('py-3')
  } else {
    nav.classList.remove('py-3')
  }
})