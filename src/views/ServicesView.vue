<script setup>
import * as Icons from '@element-plus/icons-vue'
import PageHero from '@/components/layout/PageHero.vue'
import { services, googleBusiness } from '@/data/site'

const getIcon = (name) => Icons[name] || Icons.Box
</script>

<template>
  <div>
    <PageHero
      title="Hizmetlerimiz"
      :subtitle="googleBusiness.pageMeta.services.description"
    />

    <section class="section page-content">
      <div class="container">
        <div class="services-grid">
          <router-link
            v-for="(service, i) in services"
            :key="service.slug"
            :to="`/hizmetler/${service.slug}`"
            class="service-card"
            v-reveal="(i % 3) * 100"
            v-tilt
          >
            <div class="service-card__icon">
              <el-icon :size="28"><component :is="getIcon(service.icon)" /></el-icon>
            </div>
            <h3>{{ service.title }}</h3>
            <p>{{ service.description }}</p>
            <span class="service-card__link">Detaylı Bilgi →</span>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page-content {
  background: var(--color-bg-alt);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.service-card {
  background: #fff;
  border-radius: 16px;
  padding: 32px;
  border: 1px solid var(--color-border);
  transition: transform 0.25s, box-shadow 0.25s;
  display: block;
}

.service-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.service-card__icon {
  width: 52px;
  height: 52px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  margin-bottom: 20px;
}

.service-card h3 {
  font-size: 1.1rem;
  color: var(--color-primary);
  margin-bottom: 12px;
}

.service-card p {
  font-size: 0.92rem;
  color: var(--color-text-muted);
  line-height: 1.7;
  margin-bottom: 16px;
}

.service-card__link {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-accent);
}

@media (max-width: 1024px) {
  .services-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .services-grid {
    grid-template-columns: 1fr;
  }
}
</style>
