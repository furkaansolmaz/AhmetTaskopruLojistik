<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  breadcrumb: { type: Array, default: () => [] },
})

const route = useRoute()

const crumbs = computed(() => {
  if (props.breadcrumb.length) return props.breadcrumb
  return route.meta.breadcrumb || []
})
</script>

<template>
  <section class="page-hero">
    <div class="page-hero__bg" v-parallax="50" />
    <div class="page-hero__orb" v-parallax="75" aria-hidden="true" />
    <div class="container page-hero__content">
      <el-breadcrumb separator="/" class="page-hero__breadcrumb" v-reveal>
        <el-breadcrumb-item :to="{ path: '/' }">Ana Sayfa</el-breadcrumb-item>
        <el-breadcrumb-item v-for="(crumb, i) in crumbs" :key="i">
          {{ crumb }}
        </el-breadcrumb-item>
      </el-breadcrumb>
      <h1 :key="title" v-reveal-text="150">{{ title }}</h1>
      <p v-if="subtitle" v-reveal="500">{{ subtitle }}</p>
    </div>
  </section>
</template>

<style scoped>
.page-hero {
  position: relative;
  padding: 72px 0;
  overflow: hidden;
}

.page-hero__bg {
  position: absolute;
  inset: -30% 0;
  background: linear-gradient(120deg, var(--color-primary-dark) 0%, var(--color-primary) 50%, var(--color-primary-light) 100%);
  z-index: 0;
  will-change: transform;
}

.page-hero__bg::before {
  content: '';
  position: absolute;
  top: -40%;
  right: -10%;
  width: 480px;
  height: 480px;
  background: radial-gradient(circle, rgba(237, 125, 24, 0.22) 0%, transparent 65%);
}

.page-hero__bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background: url('https://images.unsplash.com/photo-1494412574642-9f4cb0db7349?w=1600&q=80') center/cover;
  opacity: 0.1;
  mix-blend-mode: luminosity;
}

.page-hero__orb {
  position: absolute;
  top: -25%;
  right: -8%;
  width: 420px;
  height: 420px;
  background: radial-gradient(circle, rgba(237, 125, 24, 0.25) 0%, transparent 68%);
  z-index: 0;
  pointer-events: none;
  will-change: transform;
}

.page-hero__content {
  position: relative;
  z-index: 1;
}

.page-hero__breadcrumb {
  margin-bottom: 18px;
}

.page-hero__breadcrumb :deep(.el-breadcrumb__inner),
.page-hero__breadcrumb :deep(.el-breadcrumb__separator) {
  color: rgba(255, 255, 255, 0.7) !important;
}

.page-hero__breadcrumb :deep(.el-breadcrumb__inner.is-link:hover) {
  color: var(--color-accent) !important;
}

.page-hero__breadcrumb :deep(.el-breadcrumb__item:last-child .el-breadcrumb__inner) {
  color: #fff !important;
  font-weight: 600;
}

.page-hero h1 {
  font-size: clamp(1.75rem, 4vw, 2.75rem);
  font-weight: 800;
  color: #fff;
  margin-bottom: 12px;
}

.page-hero p {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.8);
  max-width: 600px;
  line-height: 1.6;
}
</style>
