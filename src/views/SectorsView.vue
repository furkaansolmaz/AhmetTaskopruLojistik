<script setup>
import * as Icons from '@element-plus/icons-vue'
import PageHero from '@/components/layout/PageHero.vue'
import { sectors, getWhatsAppUrl } from '@/data/site'

const getIcon = (name) => Icons[name] || Icons.OfficeBuilding
</script>

<template>
  <div>
    <PageHero
      title="Sektörler"
      subtitle="Her sektörün kendine özgü lojistik ihtiyaçlarına özel çözümler sunuyoruz."
    />

    <section class="section page-content">
      <div class="container">
        <div class="sectors-grid">
          <div
            v-for="(sector, i) in sectors"
            :key="sector.name"
            class="sector-card"
            v-reveal:scale="(i % 4) * 80"
            v-tilt="6"
          >
            <div class="sector-card__icon">
              <el-icon :size="24" color="#fff"><component :is="getIcon(sector.icon)" /></el-icon>
            </div>
            <h3>{{ sector.name }}</h3>
            <p>{{ sector.desc }}</p>
            <a :href="getWhatsAppUrl()" target="_blank" rel="noopener noreferrer" class="sector-card__link">
              Teklif Al (WhatsApp) →
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page-content {
  background: var(--color-bg-alt);
}

.sectors-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.sector-card {
  background: #fff;
  border-radius: 12px;
  padding: 28px;
  border: 1px solid var(--color-border);
  transition: box-shadow 0.25s;
}

.sector-card:hover {
  box-shadow: var(--shadow-md);
}

.sector-card__icon {
  width: 44px;
  height: 44px;
  background: var(--color-primary);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.sector-card h3 {
  font-size: 1.05rem;
  color: var(--color-primary);
  margin-bottom: 8px;
}

.sector-card p {
  font-size: 0.88rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin-bottom: 16px;
}

.sector-card__link {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-accent);
}

@media (max-width: 1024px) {
  .sectors-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .sectors-grid {
    grid-template-columns: 1fr;
  }
}
</style>
