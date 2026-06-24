<script setup>
import HeroSection from '@/components/home/HeroSection.vue'
import StatsSection from '@/components/home/StatsSection.vue'
import AboutSection from '@/components/home/AboutSection.vue'
import ServicesSection from '@/components/home/ServicesSection.vue'
import SectorsSection from '@/components/home/SectorsSection.vue'
import CTABanner from '@/components/home/CTABanner.vue'
</script>

<template>
  <div class="home-flow">
    <HeroSection />
    <div class="section-wave section-wave--down" aria-hidden="true" />
    <StatsSection />
    <AboutSection />
    <div class="section-wave section-wave--up section-wave--alt" aria-hidden="true" />
    <ServicesSection />
    <SectorsSection />
    <CTABanner />
  </div>
</template>

<style scoped>
.home-flow {
  position: relative;
}

.section-wave {
  position: relative;
  z-index: 2;
  height: 56px;
  margin-top: -1px;
  background: var(--color-bg);
  clip-path: ellipse(58% 100% at 50% 100%);
}

.section-wave--down {
  margin-top: -28px;
  background: var(--color-accent);
}

.section-wave--up {
  margin-top: -1px;
  margin-bottom: -28px;
  clip-path: ellipse(58% 100% at 50% 0%);
}

.section-wave--alt {
  background: var(--color-bg-alt);
}
</style>
