// Word-by-word title reveal.
// Splits a plain-text element into words that rise+fade in sequence when scrolled into view.
// Usage: v-reveal-text   (only applies to elements with no child elements)
//        v-reveal-text="200"  → 200ms base delay before the first word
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
          entry.target.classList.add('rt-in')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.25, rootMargin: '0px 0px -5% 0px' },
  )
  return observer
}

export default {
  mounted(el, binding) {
    if (prefersReduced) return
    // Only split plain text — skip elements that contain markup (e.g. <em>, <br>).
    if (el.children.length > 0) return

    const text = el.textContent
    if (!text || !text.trim()) return

    const base = Number(binding.value) || 0
    el.textContent = ''
    el.classList.add('rt')

    let wordIndex = 0
    text.split(/(\s+)/).forEach((token) => {
      if (/^\s+$/.test(token)) {
        el.appendChild(document.createTextNode(token))
        return
      }
      const span = document.createElement('span')
      span.className = 'rt-word'
      span.textContent = token
      span.style.transitionDelay = `${base + wordIndex * 65}ms`
      el.appendChild(span)
      wordIndex += 1
    })

    getObserver().observe(el)
  },
  unmounted(el) {
    if (observer) observer.unobserve(el)
  },
}
