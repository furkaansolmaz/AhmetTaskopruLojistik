// Scroll-reveal directive.
// Usage:
//   v-reveal            → fade + rise
//   v-reveal:left       → slide in from left
//   v-reveal:right      → slide in from right
//   v-reveal:scale      → fade + scale up
//   v-reveal="120"      → 120ms stagger delay (combine: v-reveal:left="120")
const prefersReduced =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

let observer = null

const getObserver = () => {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
  )
  return observer
}

export default {
  mounted(el, binding) {
    if (prefersReduced) {
      el.classList.add('is-visible')
      return
    }

    el.classList.add('reveal')
    if (binding.arg) el.classList.add(`reveal--${binding.arg}`)

    const delay = Number(binding.value)
    if (delay) el.style.transitionDelay = `${delay}ms`

    getObserver().observe(el)
  },
  unmounted(el) {
    if (observer) observer.unobserve(el)
  },
}
