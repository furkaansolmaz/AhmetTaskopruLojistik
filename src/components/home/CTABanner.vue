<script setup>
import { getWhatsAppUrl } from '@/data/site'
import RevealHeading from '@/components/motion/RevealHeading.vue'
import ParallaxBlob from '@/components/motion/ParallaxBlob.vue'

const whatsappUrl = getWhatsAppUrl()
</script>

<template>
  <section class="cta">
    <ParallaxBlob color="light" :speed="35" size="500px" top="-30%" right="-10%" />
    <ParallaxBlob color="accent" :speed="60" size="380px" bottom="-40%" left="-5%" />
    <div class="cta__grain" aria-hidden="true" />
    <div class="container cta__inner">
      <div class="cta__text" v-reveal:left>
        <span class="cta__eyebrow">Teklif &amp; Danışmanlık</span>
        <RevealHeading
          tag="h2"
          :lines="['Lojistik İhtiyaçlarınız', 'İçin Yanınızdayız']"
          :accent="[1]"
          class="cta__title"
        />
        <p v-reveal="400">
          Size en uygun taşımacılık çözümünü birlikte planlayalım.
          Uzman ekibimiz ihtiyaçlarınızı analiz ederek size özel teklif hazırlasın.
        </p>
      </div>
      <div class="cta__action" v-reveal:right="200">
        <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer">
          <el-button type="warning" size="large" round class="cta__btn">
            Hemen Teklif Alın
          </el-button>
        </a>
        <router-link to="/iletisim" class="cta__secondary">İletişim sayfası →</router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta {
  position: relative;
  overflow: hidden;
  background: linear-gradient(125deg, var(--color-primary-dark) 0%, var(--color-primary) 45%, #1a5f8a 100%);
  padding: 88px 0;
}

.cta__grain {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
  opacity: 0.5;
  pointer-events: none;
}

.cta__inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 48px;
}

.cta__eyebrow {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-accent);
  margin-bottom: 16px;
}

.cta__title {
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  font-weight: 800;
  color: #fff;
  line-height: 1.15;
  margin-bottom: 16px;
}

.cta__text p {
  color: rgba(255, 255, 255, 0.78);
  max-width: 520px;
  line-height: 1.75;
  font-size: 1.05rem;
}

.cta__action {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
}

.cta__btn {
  min-width: 220px;
}

.cta__secondary {
  font-size: 0.9rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.65);
  transition: color 0.2s;
}

.cta__secondary:hover {
  color: var(--color-accent);
}

@media (max-width: 768px) {
  .cta__inner {
    flex-direction: column;
    text-align: center;
  }

  .cta__text p {
    margin: 0 auto;
  }
}
</style>
