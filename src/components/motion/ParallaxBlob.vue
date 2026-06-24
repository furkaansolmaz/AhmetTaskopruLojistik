<script setup>
defineProps({
  speed: { type: Number, default: 55 },
  color: { type: String, default: 'accent' },
  size: { type: String, default: '420px' },
  top: { type: String, default: 'auto' },
  left: { type: String, default: 'auto' },
  right: { type: String, default: 'auto' },
  bottom: { type: String, default: 'auto' },
})
</script>

<template>
  <div
    class="blob"
    :class="`blob--${color}`"
    v-parallax="speed"
    :style="{ width: size, height: size, top, left, right, bottom }"
    aria-hidden="true"
  />
</template>

<style scoped>
.blob {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
  filter: blur(60px);
  opacity: 0.45;
  will-change: transform;
}

.blob--accent {
  background: radial-gradient(circle, rgba(237, 125, 24, 0.55) 0%, transparent 70%);
}

.blob--navy {
  background: radial-gradient(circle, rgba(10, 37, 64, 0.35) 0%, transparent 70%);
}

.blob--light {
  background: radial-gradient(circle, rgba(255, 255, 255, 0.12) 0%, transparent 70%);
}
</style>
