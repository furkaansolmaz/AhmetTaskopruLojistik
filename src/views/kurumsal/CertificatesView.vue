<script setup>
import PageHero from '@/components/layout/PageHero.vue'
import KurumsalSidebar from '@/components/layout/KurumsalSidebar.vue'
import { certificates } from '@/data/site'
</script>

<template>
  <div>
    <PageHero
      title="Belgelerimiz"
      subtitle="Kalite, güvenlik ve çevre standartlarında uluslararası sertifikalarımız."
    />

    <section class="section page-content">
      <div class="container">
        <div class="page-grid">
          <KurumsalSidebar />

          <div class="page-main">
            <p class="intro">
              Operasyonlarımızı uluslararası standartlara uygun şekilde yürütüyor,
              düzenli denetimlerle sertifikalarımızı güncel tutuyoruz.
            </p>

            <div class="cert-grid">
              <div
                v-for="(cert, i) in certificates"
                :key="cert.name"
                class="cert-card"
                v-reveal="(i % 2) * 100"
                v-tilt="6"
              >
                <div class="cert-card__icon">
                  <el-icon :size="28" color="#fff"><Medal /></el-icon>
                </div>
                <h3>{{ cert.name }}</h3>
                <p>{{ cert.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { Medal } from '@element-plus/icons-vue'
export default { components: { Medal } }
</script>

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

.intro {
  color: var(--color-text-muted);
  line-height: 1.8;
  margin-bottom: 32px;
}

.cert-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.cert-card {
  background: var(--color-bg-alt);
  border-radius: 12px;
  padding: 28px;
  border: 1px solid var(--color-border);
  transition: box-shadow 0.2s;
}

.cert-card:hover {
  box-shadow: var(--shadow-md);
}

.cert-card__icon {
  width: 52px;
  height: 52px;
  background: var(--color-accent);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.cert-card h3 {
  font-size: 1.05rem;
  color: var(--color-primary);
  margin-bottom: 8px;
}

.cert-card p {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  margin: 0;
}

@media (max-width: 1024px) {
  .page-grid {
    grid-template-columns: 1fr;
  }

  .cert-grid {
    grid-template-columns: 1fr;
  }
}
</style>
