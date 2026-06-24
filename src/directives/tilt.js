// Interactive 3D tilt on pointer move (desktop / fine-pointer only).
// Usage: v-tilt   or   v-tilt="10"  (max degrees)
const prefersReduced =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default {
  mounted(el, binding) {
    if (prefersReduced) return
    if (window.matchMedia && window.matchMedia('(hover: none)').matches) return

    const max = Number(binding.value) || 7
    const glare = el.querySelector('.tilt-card__glare')

    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-6px) scale3d(1.02, 1.02, 1.02)`

      if (glare) {
        const gx = ((px + 0.5) * 100).toFixed(1)
        const gy = ((py + 0.5) * 100).toFixed(1)
        glare.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.38) 0%, transparent 58%)`
        glare.style.opacity = '1'
      }
    }
    const onEnter = () => {
      el.style.transition = 'transform 0.12s ease-out'
    }
    const onLeave = () => {
      el.style.transition = 'transform 0.45s var(--ease-out)'
      el.style.transform = ''
      if (glare) {
        glare.style.opacity = '0'
      }
    }

    el.style.willChange = 'transform'
    el.style.transformStyle = 'preserve-3d'
    el.addEventListener('mouseenter', onEnter)
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    el.__tilt = { onEnter, onMove, onLeave }
  },
  unmounted(el) {
    if (!el.__tilt) return
    el.removeEventListener('mouseenter', el.__tilt.onEnter)
    el.removeEventListener('mousemove', el.__tilt.onMove)
    el.removeEventListener('mouseleave', el.__tilt.onLeave)
  },
}
