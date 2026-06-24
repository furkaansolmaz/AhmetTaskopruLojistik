<script setup>
import { solutions } from '@/data/site'
</script>

<template>
  <section class="section solutions">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">Çözümlerimiz</span>
        <h2 class="section-title">Entegre Lojistik Çözümleri</h2>
        <p class="section-desc">
          Onlarca servisle kafanızı karıştırmıyoruz. Tüm lojistik ihtiyaçlarınızı
          tek bir çatı altında topluyoruz.
        </p>
      </div>

      <div class="solutions__grid">
        <router-link
          v-for="(solution, index) in solutions"
          :key="solution.slug"
          :to="`/cozumler/${solution.slug}`"
          class="solutions__item"
          :class="{ 'solutions__item--featured': index === 0 }"
        >
          <span class="solutions__tag">{{ solution.tag }}</span>
          <h3>{{ solution.title }}</h3>
          <p>{{ solution.description }}</p>
          <span class="solutions__link">Keşfet →</span>
        </router-link>
      </div>

      <div class="section-footer">
        <router-link to="/cozumler">
          <el-button type="warning" round plain>Tüm Çözümleri Gör</el-button>
        </router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.solutions {
  background: var(--color-bg);
}

.solutions__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.solutions__item {
  background: var(--color-bg-alt);
  border-radius: 16px;
  padding: 32px 24px;
  border: 1px solid var(--color-border);
  transition: box-shadow 0.25s, transform 0.25s;
  display: flex;
  flex-direction: column;
}

.solutions__item:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.solutions__item--featured {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  border-color: transparent;
  color: #fff;
}

.solutions__item--featured .solutions__tag {
  background: rgba(230, 126, 34, 0.3);
  color: var(--color-accent);
}

.solutions__item--featured h3,
.solutions__item--featured .solutions__link {
  color: #fff;
}

.solutions__item--featured p {
  color: rgba(255, 255, 255, 0.75);
}

.solutions__tag {
  display: inline-block;
  background: rgba(230, 126, 34, 0.12);
  color: var(--color-accent);
  font-size: 0.75rem;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 20px;
  margin-bottom: 16px;
  align-self: flex-start;
}

.solutions__item h3 {
  font-size: 1.15rem;
  color: var(--color-primary);
  margin-bottom: 12px;
}

.solutions__item p {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.7;
  flex: 1;
  margin-bottom: 16px;
}

.solutions__link {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-accent);
}

.section-footer {
  text-align: center;
  margin-top: 40px;
}

@media (max-width: 1024px) {
  .solutions__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .solutions__grid {
    grid-template-columns: 1fr;
  }
}
</style>
