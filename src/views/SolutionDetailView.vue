<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHero from '@/components/layout/PageHero.vue'
import { solutions } from '@/data/site'

const route = useRoute()
const router = useRouter()

const solution = computed(() => solutions.find((s) => s.slug === route.params.slug))

watch(
  () => route.params.slug,
  () => {
    if (!solution.value) router.replace('/cozumler')
  },
  { immediate: true },
)
</script>

<template>
  <div v-if="solution">
    <PageHero :title="solution.title" :subtitle="solution.description" />

    <section class="section page-content">
      <div class="container">
        <div class="detail-grid">
          <div class="detail-main">
            <span class="tag">{{ solution.tag }}</span>
            <p v-for="(para, i) in solution.content" :key="i" class="detail-text">{{ para }}</p>

            <router-link to="/iletisim">
              <el-button type="warning" size="large" round>Bu Çözüm İçin Teklif Alın</el-button>
            </router-link>
          </div>

          <aside>
            <el-card shadow="never" class="other-card">
              <h4>Diğer Çözümler</h4>
              <router-link
                v-for="s in solutions.filter((x) => x.slug !== solution.slug)"
                :key="s.slug"
                :to="`/cozumler/${s.slug}`"
                class="other-link"
              >
                {{ s.title }}
              </router-link>
            </el-card>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page-content {
  background: var(--color-bg-alt);
}

.detail-grid {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 40px;
}

.tag {
  display: inline-block;
  background: rgba(230, 126, 34, 0.12);
  color: var(--color-accent);
  font-size: 0.8rem;
  font-weight: 600;
  padding: 4px 14px;
  border-radius: 20px;
  margin-bottom: 20px;
}

.detail-text {
  color: var(--color-text-muted);
  line-height: 1.8;
  font-size: 1.05rem;
  margin-bottom: 32px;
}

.other-card {
  border-radius: 12px;
  border: 1px solid var(--color-border);
}

.other-card h4 {
  color: var(--color-primary);
  margin-bottom: 12px;
}

.other-link {
  display: block;
  padding: 10px 0;
  font-size: 0.9rem;
  border-bottom: 1px solid var(--color-border);
  transition: color 0.2s;
}

.other-link:hover {
  color: var(--color-accent);
}

@media (max-width: 768px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }
}
</style>
