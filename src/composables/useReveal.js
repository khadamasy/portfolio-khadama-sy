// Directive v-reveal : fait apparaître doucement un élément quand il entre à l'écran.
// Utilise uniquement des classes CSS (aucun style inline) pour permettre une CSP stricte style-src 'self'.
const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

let observer = null
function getObserver() {
  if (observer || typeof IntersectionObserver === 'undefined') return observer
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  )
  return observer
}

export const vReveal = {
  mounted(el, binding) {
    el.classList.add('reveal')
    const delay = Number(binding.value) || 0
    if (delay > 0) {
      const step = Math.min(Math.round(delay / 40) * 40, 400)
      if (step > 0) el.classList.add(`reveal--d${step}`)
    }
    const io = getObserver()
    if (!io || prefersReducedMotion()) {
      el.classList.add('is-visible')
      return
    }
    io.observe(el)
  },
  unmounted(el) {
    if (observer) observer.unobserve(el)
  },
}
