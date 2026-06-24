// Lightweight scroll parallax. A single rAF-throttled scroll handler drives all
// registered elements. Usage: v-parallax  or  v-parallax="60"  (px travel range)
const prefersReduced =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const items = new Set()
let ticking = false
let bound = false

const update = () => {
  const vh = window.innerHeight || 1
  items.forEach((el) => {
    const r = el.getBoundingClientRect()
    const center = r.top + r.height / 2
    const offset = (center - vh / 2) / vh // ~ -1 .. 1
    const speed = el.__pSpeed || 40
    el.style.transform = `translate3d(0, ${(offset * speed).toFixed(1)}px, 0)`
  })
  ticking = false
}

const onScroll = () => {
  if (!ticking) {
    ticking = true
    requestAnimationFrame(update)
  }
}

export default {
  mounted(el, binding) {
    if (prefersReduced) return
    el.__pSpeed = Number(binding.value) || 40
    items.add(el)
    if (!bound) {
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onScroll)
      bound = true
    }
    requestAnimationFrame(update)
  },
  unmounted(el) {
    items.delete(el)
  },
}
