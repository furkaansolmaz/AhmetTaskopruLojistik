<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  lines: { type: Array, required: true },
  tag: { type: String, default: 'h2' },
  /** Line indices (0-based) rendered with accent gradient */
  accent: { type: Array, default: () => [] },
  baseDelay: { type: Number, default: 0 },
  wordGap: { type: Number, default: 58 },
})

const root = ref(null)
let observer = null

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || !root.value) {
    root.value?.classList.add('rh--ready')
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          root.value?.classList.add('rh--in')
          observer?.disconnect()
        }
      })
    },
    { threshold: 0.2, rootMargin: '0px 0px -6% 0px' },
  )
  observer.observe(root.value)
})

onUnmounted(() => observer?.disconnect())

const wordDelay = (lineIndex, wordIndex) =>
  props.baseDelay + lineIndex * 180 + wordIndex * props.wordGap
</script>

<template>
  <component :is="tag" ref="root" class="rh">
    <span
      v-for="(line, li) in lines"
      :key="li"
      class="rh__line"
      :class="{ 'rh__line--accent': accent.includes(li) }"
    >
      <span
        v-for="(word, wi) in line.split(' ')"
        :key="`${li}-${wi}`"
        class="rh__word"
        :style="{ transitionDelay: `${wordDelay(li, wi)}ms` }"
      >{{ word }}</span>
    </span>
  </component>
</template>

<style scoped>
.rh {
  margin: 0;
}

.rh__line {
  display: block;
}

.rh__word {
  display: inline-block;
  margin-right: 0.28em;
  opacity: 0;
  transform: translateY(0.55em) rotateX(12deg);
  transform-origin: bottom center;
  transition:
    opacity 0.65s var(--ease-out),
    transform 0.75s var(--ease-out);
  will-change: opacity, transform;
}

.rh__line--accent .rh__word {
  background: linear-gradient(120deg, var(--color-accent), #ffb066);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.rh--in .rh__word,
.rh--ready .rh__word {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .rh__word {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
