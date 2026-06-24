<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import * as Icons from '@element-plus/icons-vue'
import { CircleCheck } from '@element-plus/icons-vue'
import PageHero from '@/components/layout/PageHero.vue'
import { services, getWhatsAppUrl } from '@/data/site'

const route = useRoute()
const router = useRouter()

const service = computed(() => services.find((s) => s.slug === route.params.slug))

watch(
  () => route.params.slug,
  () => {
    if (!service.value) router.replace('/hizmetler')
  },
  { immediate: true },
)

const getIcon = (name) => Icons[name] || Icons.Box

const whatsappUrl = computed(() =>
  getWhatsAppUrl(`Merhaba, ${service.value?.title} hizmeti hakkında teklif almak istiyorum.`),
)
</script>

<template>
  <div v-if="service">
    <PageHero :title="service.title" :subtitle="service.description" />

    <section class="section page-content">
      <div class="container">
        <div class="detail-grid">
          <div class="detail-main">
            <div class="detail-icon">
              <el-icon :size="36"><component :is="getIcon(service.icon)" /></el-icon>
            </div>
            <p v-for="(para, i) in service.content" :key="i" class="detail-text">{{ para }}</p>

            <h3>Öne Çıkan Özellikler</h3>
            <ul class="feature-list">
              <li v-for="feat in service.features" :key="feat">
                <el-icon color="var(--color-accent)"><CircleCheck /></el-icon>
                {{ feat }}
              </li>
            </ul>
          </div>

          <aside class="detail-aside">
            <el-card shadow="never" class="cta-card">
              <h4>Teklif Alın</h4>
              <p>Bu hizmet hakkında detaylı bilgi ve fiyat teklifi için bizimle iletişime geçin.</p>
              <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer">
                <el-button type="warning" round style="width: 100%">WhatsApp ile Teklif Al</el-button>
              </a>
            </el-card>

            <el-card shadow="never" class="other-card">
              <h4>Diğer Hizmetler</h4>
              <router-link
                v-for="s in services.filter((x) => x.slug !== service.slug)"
                :key="s.slug"
                :to="`/hizmetler/${s.slug}`"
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
  background: var(--color-bg);
}

.detail-grid {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 40px;
  align-items: start;
}

.detail-icon {
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  margin-bottom: 24px;
}

.detail-text {
  color: var(--color-text-muted);
  line-height: 1.8;
  margin-bottom: 16px;
  font-size: 1.02rem;
}

.detail-main h3 {
  font-size: 1.2rem;
  color: var(--color-primary);
  margin: 32px 0 16px;
}

.feature-list {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.feature-list li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: var(--color-bg-alt);
  border-radius: 8px;
  font-size: 0.92rem;
}

.cta-card,
.other-card {
  border-radius: 12px;
  border: 1px solid var(--color-border);
  margin-bottom: 16px;
}

.cta-card h4,
.other-card h4 {
  color: var(--color-primary);
  margin-bottom: 12px;
}

.cta-card p {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  margin-bottom: 16px;
  line-height: 1.6;
}

.other-link {
  display: block;
  padding: 10px 0;
  font-size: 0.9rem;
  color: var(--color-text);
  border-bottom: 1px solid var(--color-border);
  transition: color 0.2s;
}

.other-link:hover {
  color: var(--color-accent);
}

.other-link:last-child {
  border-bottom: none;
}

@media (max-width: 900px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }

  .feature-list {
    grid-template-columns: 1fr;
  }
}
</style>
