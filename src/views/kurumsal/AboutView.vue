<script setup>
import PageHero from '@/components/layout/PageHero.vue'
import KurumsalSidebar from '@/components/layout/KurumsalSidebar.vue'
import AppLogo from '@/components/layout/AppLogo.vue'
import { stats, googleBusiness } from '@/data/site'
</script>

<template>
  <div>
    <PageHero
      title="Hakkımızda"
      subtitle="Elazığ merkezli yurtiçi nakliye ve taşımacılık firması."
    />

    <section class="section page-content">
      <div class="container">
        <div class="page-grid">
          <KurumsalSidebar />

          <div class="page-main">
            <div class="about-intro" v-reveal>
              <div class="about-intro__logo">
                <AppLogo variant="hero" />
              </div>
              <div>
                <h2>Lojistiğin Dönüştürücü Gücüne İnanıyoruz</h2>
                <p>{{ googleBusiness.description }}</p>
              </div>
            </div>

            <div class="stats-row" v-reveal:scale>
              <div v-for="stat in stats" :key="stat.label" class="stats-row__item">
                <span class="stats-row__value">{{ stat.value }}</span>
                <span class="stats-row__label">{{ stat.label }}</span>
              </div>
            </div>

            <div class="values" v-reveal>
              <h3>Değerlerimiz</h3>
              <div class="values__grid">
                <div class="values__card">
                  <strong>Güvenilirlik</strong>
                  <p>Her yükü kendi yükümüz gibi taşır, sözümüzün arkasında dururuz.</p>
                </div>
                <div class="values__card">
                  <strong>İnovasyon</strong>
                  <p>Teknolojik gelişmeleri operasyonlarımıza entegre ederiz.</p>
                </div>
                <div class="values__card">
                  <strong>Müşteri Odaklılık</strong>
                  <p>Her müşteriye özel çözümler üretir, uzun vadeli ortaklıklar kurarız.</p>
                </div>
                <div class="values__card">
                  <strong>Sürdürülebilirlik</strong>
                  <p>Çevreye duyarlı operasyonlarla geleceğe yatırım yaparız.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page-content {
  background: var(--color-bg);
}

.page-grid {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 40px;
  align-items: start;
}

.about-intro {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 40px;
  margin-bottom: 48px;
  align-items: start;
}

.about-intro__logo {
  display: flex;
  align-items: center;
  justify-content: center;
}

.about-intro__logo :deep(.app-logo--hero) {
  max-width: 100%;
  box-shadow: var(--shadow-md);
}

.about-intro h2 {
  font-size: 1.5rem;
  color: var(--color-primary);
  margin-bottom: 16px;
}

.about-intro p {
  color: var(--color-text-muted);
  line-height: 1.8;
  margin-bottom: 12px;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 48px;
}

.stats-row__item {
  background: var(--color-bg-alt);
  border-radius: 12px;
  padding: 24px;
  text-align: center;
  border: 1px solid var(--color-border);
}

.stats-row__value {
  display: block;
  font-size: 2rem;
  font-weight: 800;
  color: var(--color-accent);
}

.stats-row__label {
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.values h3 {
  font-size: 1.3rem;
  color: var(--color-primary);
  margin-bottom: 20px;
}

.values__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.values__card {
  background: var(--color-bg-alt);
  border-radius: 12px;
  padding: 24px;
  border-left: 4px solid var(--color-accent);
}

.values__card strong {
  display: block;
  color: var(--color-primary);
  margin-bottom: 8px;
}

.values__card p {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

@media (max-width: 1024px) {
  .page-grid {
    grid-template-columns: 1fr;
  }

  .about-intro {
    grid-template-columns: 1fr;
  }

  .stats-row {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .values__grid,
  .stats-row {
    grid-template-columns: 1fr;
  }
}
</style>
