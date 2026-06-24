<script setup>
import * as Icons from '@element-plus/icons-vue'
import { services } from '@/data/site'
import RevealHeading from '@/components/motion/RevealHeading.vue'
import ParallaxBlob from '@/components/motion/ParallaxBlob.vue'

const getIcon = (name) => Icons[name] || Icons.Box
</script>

<template>
  <section class="section services">
    <ParallaxBlob color="accent" :speed="50" size="360px" top="-20%" left="-8%" />
    <ParallaxBlob color="navy" :speed="35" size="280px" bottom="-15%" right="-5%" />
    <div class="container">
      <div class="section-header" v-reveal>
        <span class="section-tag">Hizmetlerimiz</span>
        <RevealHeading
          tag="h2"
          class="section-title"
          :lines="['Yurtiçi Nakliye ve', 'Ticaret Hizmetlerimiz']"
        />
        <p class="section-desc">
          Nakliye, taşımacılık ve ticari hizmetlerimizle ihtiyaçlarınıza tek noktadan çözüm sunuyoruz.
        </p>
      </div>

      <div class="services__grid">
        <router-link
          v-for="(service, i) in services"
          :key="service.slug"
          :to="`/hizmetler/${service.slug}`"
          class="services__card"
          v-reveal="(i % 3) * 110"
          v-tilt
        >
          <div class="services__icon">
            <el-icon :size="32"><component :is="getIcon(service.icon)" /></el-icon>
          </div>
          <h3>{{ service.title }}</h3>
          <p>{{ service.description }}</p>
          <span class="services__link">Detaylı Bilgi →</span>
        </router-link>
      </div>

      <div class="section-footer">
        <router-link to="/hizmetler">
          <el-button type="warning" round plain>Tüm Hizmetleri Gör</el-button>
        </router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services {
  position: relative;
  overflow: hidden;
  background: var(--color-bg-alt);
}

.services__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.services__card {
  position: relative;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 34px 32px;
  box-shadow: var(--shadow-sm);
  transition: transform 0.3s var(--ease-out), box-shadow 0.3s var(--ease-out), border-color 0.3s;
  display: block;
  overflow: hidden;
}

.services__card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--color-accent), #ffb066);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.35s var(--ease-out);
}

.services__card:hover {
  box-shadow: var(--shadow-lg);
  border-color: transparent;
}

.services__card:hover::before {
  transform: scaleX(1);
}

.section-footer {
  text-align: center;
  margin-top: 48px;
}

.services__icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  margin-bottom: 22px;
  box-shadow: 0 8px 18px -6px rgba(10, 37, 64, 0.4);
  transition: transform 0.3s var(--ease-out), background 0.3s;
}

.services__card:hover .services__icon {
  transform: scale(1.06) rotate(-3deg);
  background: linear-gradient(135deg, var(--color-accent), var(--color-accent-hover));
}

.services__card h3 {
  font-size: 1.18rem;
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: 12px;
}

.services__card p {
  font-size: 0.92rem;
  color: var(--color-text-muted);
  line-height: 1.7;
  margin-bottom: 18px;
}

.services__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--color-accent) !important;
  transition: gap 0.25s var(--ease-out);
}

.services__card:hover .services__link {
  gap: 12px;
}

@media (max-width: 1024px) {
  .services__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .services__grid {
    grid-template-columns: 1fr;
  }
}
</style>
