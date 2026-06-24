<script setup>
defineProps({
  maxTilt: { type: Number, default: 8 },
  padding: { type: Boolean, default: true },
})
</script>

<template>
  <div class="tilt-card" v-tilt="maxTilt">
    <div class="tilt-card__glare" aria-hidden="true" />
    <div class="tilt-card__inner" :class="{ 'tilt-card__inner--pad': padding }">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.tilt-card {
  position: relative;
  border-radius: inherit;
  transform-style: preserve-3d;
  will-change: transform;
}

.tilt-card__glare {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background: radial-gradient(
    circle at 50% 50%,
    rgba(255, 255, 255, 0.35) 0%,
    transparent 55%
  );
  transition: opacity 0.35s ease;
  z-index: 2;
}

.tilt-card:hover .tilt-card__glare {
  opacity: 1;
}

.tilt-card__inner {
  position: relative;
  z-index: 1;
  height: 100%;
  border-radius: inherit;
}

.tilt-card__inner--pad {
  /* padding handled by parent card styles */
}
</style>
