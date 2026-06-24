<script setup>
import PageHero from '@/components/layout/PageHero.vue'
import { solutions } from '@/data/site'
</script>

<template>
  <div>
    <PageHero
      title="Çözümlerimiz"
      subtitle="Entegre lojistik çözümlerimizle tüm ihtiyaçlarınızı tek çatı altında karşılıyoruz."
    />

    <section class="section page-content">
      <div class="container">
        <div class="solutions-grid">
          <router-link
            v-for="(solution, index) in solutions"
            :key="solution.slug"
            :to="`/cozumler/${solution.slug}`"
            class="solution-card"
            :class="{ 'solution-card--featured': index === 0 }"
            v-reveal="(index % 2) * 100"
            v-tilt="5"
          >
            <span class="solution-card__tag">{{ solution.tag }}</span>
            <h3>{{ solution.title }}</h3>
            <p>{{ solution.description }}</p>
            <span class="solution-card__link">Keşfet →</span>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page-content {
  background: var(--color-bg);
}

.solutions-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.solution-card {
  background: var(--color-bg-alt);
  border-radius: 16px;
  padding: 36px;
  border: 1px solid var(--color-border);
  display: block;
  transition: transform 0.25s, box-shadow 0.25s;
}

.solution-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.solution-card--featured {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  border: none;
  color: #fff;
}

.solution-card--featured h3,
.solution-card--featured p,
.solution-card--featured .solution-card__link {
  color: #fff;
}

.solution-card--featured .solution-card__tag {
  background: rgba(230, 126, 34, 0.3);
  color: var(--color-accent);
}

.solution-card__tag {
  display: inline-block;
  background: rgba(230, 126, 34, 0.12);
  color: var(--color-accent);
  font-size: 0.75rem;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 20px;
  margin-bottom: 16px;
}

.solution-card h3 {
  font-size: 1.2rem;
  color: var(--color-primary);
  margin-bottom: 12px;
}

.solution-card p {
  color: var(--color-text-muted);
  line-height: 1.7;
  margin-bottom: 16px;
}

.solution-card__link {
  font-weight: 600;
  color: var(--color-accent);
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .solutions-grid {
    grid-template-columns: 1fr;
  }
}
</style>
