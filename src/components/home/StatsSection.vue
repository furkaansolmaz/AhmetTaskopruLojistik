<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { stats } from '@/data/site'

const parsed = stats.map((s) => {
  const match = String(s.value).match(/^(\D*)(\d+)(.*)$/)
  return {
    label: s.label,
    prefix: match ? match[1] : '',
    target: match ? Number(match[2]) : 0,
    suffix: match ? match[3] : '',
    raw: s.value,
  }
})

const display = ref(parsed.map((p) => (p.target ? 0 : p.raw)))
const root = ref(null)
let observer = null
let started = false

const animate = () => {
  if (started) return
  started = true

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    display.value = parsed.map((p) => `${p.prefix}${p.target}${p.suffix}`)
    return
  }

  const duration = 1600
  const start = performance.now()
  const tick = (now) => {
    const t = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(1 - t, 3)
    display.value = parsed.map(
      (p) => `${p.prefix}${Math.round(p.target * eased)}${p.suffix}`,
    )
    if (t < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          animate()
          observer.disconnect()
        }
      })
    },
    { threshold: 0.4 },
  )
  if (root.value) observer.observe(root.value)
})

onUnmounted(() => observer && observer.disconnect())
</script>

<template>
  <section class="stats" ref="root">
    <div class="stats__parallax" v-parallax="30" aria-hidden="true" />
    <div class="container">
      <div class="stats__grid">
        <div
          v-for="(stat, i) in parsed"
          :key="stat.label"
          class="stats__item"
          v-reveal="i * 90"
        >
          <span class="stats__value">{{ display[i] }}</span>
          <span class="stats__label">{{ stat.label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stats {
  position: relative;
  background: linear-gradient(120deg, var(--color-accent) 0%, var(--color-accent-hover) 100%);
  padding: 0;
  margin-top: -1px;
  overflow: hidden;
}

.stats__parallax {
  position: absolute;
  inset: -40% -20%;
  background: radial-gradient(ellipse at 30% 50%, rgba(255, 255, 255, 0.14) 0%, transparent 55%);
  pointer-events: none;
  will-change: transform;
}

.stats::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px);
  background-size: 24px 24px;
  pointer-events: none;
}

.stats__grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.stats__item {
  padding: 42px 24px;
  text-align: center;
  border-right: 1px solid rgba(255, 255, 255, 0.18);
  transition: background 0.3s var(--ease-out);
}

.stats__item:hover {
  background: rgba(255, 255, 255, 0.08);
}

.stats__item:last-child {
  border-right: none;
}

.stats__value {
  display: block;
  font-family: var(--font-display);
  font-size: 2.7rem;
  font-weight: 800;
  color: #fff;
  line-height: 1;
  margin-bottom: 10px;
  letter-spacing: -0.02em;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.12);
  font-variant-numeric: tabular-nums;
}

.stats__label {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.92);
  font-weight: 600;
  letter-spacing: 0.01em;
}

@media (max-width: 768px) {
  .stats__grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .stats__item:nth-child(2) {
    border-right: none;
  }

  .stats__item {
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  }

  .stats__item:nth-child(3),
  .stats__item:nth-child(4) {
    border-bottom: none;
  }
}
</style>
