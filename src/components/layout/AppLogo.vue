<script setup>
import { brand } from '@/data/site'

defineProps({
  variant: {
    type: String,
    default: 'header',
    validator: (v) => ['header', 'footer', 'hero'].includes(v),
  },
})
</script>

<template>
  <img
    :src="brand.logo"
    :alt="brand.logoAlt"
    class="app-logo"
    :class="`app-logo--${variant}`"
  />
</template>

<style scoped>
.app-logo {
  display: block;
  object-fit: contain;
  object-position: left center;
}

.app-logo--header {
  height: 54px;
  width: auto;
  max-width: 200px;
}

.app-logo--footer {
  height: 72px;
  width: auto;
  max-width: 220px;
  background: #fff;
  border-radius: 12px;
  padding: 8px 12px;
}

.app-logo--hero {
  height: auto;
  width: 100%;
  max-width: 320px;
  background: rgba(255, 255, 255, 0.96);
  border-radius: 16px;
  padding: 20px 24px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.2);
}

@media (max-width: 600px) {
  .app-logo--header {
    height: 46px;
    max-width: 160px;
  }
}
</style>
