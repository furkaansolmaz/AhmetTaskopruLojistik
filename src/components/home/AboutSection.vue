<script setup>
import { CircleCheck } from '@element-plus/icons-vue'
import RevealHeading from '@/components/motion/RevealHeading.vue'
import ParallaxBlob from '@/components/motion/ParallaxBlob.vue'
import aboutImage from '@/assets/about.jpg'
import { images, googleBusiness } from '@/data/site'
</script>

<template>
  <section class="section about">
    <ParallaxBlob color="navy" :speed="45" size="400px" top="8%" right="-12%" />
    <div class="container">
      <div class="about__grid">
        <div class="about__visual" v-reveal:left>
          <div class="about__img-frame">
            <div class="about__img-wrap">
              <img
                :src="aboutImage"
                :alt="images.aboutAlt"
                width="640"
                height="480"
                fetchpriority="high"
                decoding="async"
              />
              <div class="about__badge">
                <span class="about__badge-num">25+</span>
                <span class="about__badge-text">Yıllık Tecrübe</span>
              </div>
            </div>
          </div>
        </div>

        <div class="about__content" v-reveal:right="120">
          <span class="section-tag">Hakkımızda</span>
          <RevealHeading
            tag="h2"
            class="section-title"
            :lines="['Lojistiğin Dönüştürücü', 'Gücüne İnanıyoruz']"
            :accent="[1]"
          />
          <p class="about__text">
            {{ googleBusiness.description }}
          </p>

          <div class="about__features">
            <div class="about__feature">
              <span class="about__feature-icon"><el-icon :size="20"><CircleCheck /></el-icon></span>
              <div>
                <strong>ISO Sertifikalı Operasyonlar</strong>
                <p>Kalite ve güvenlik standartlarında hizmet</p>
              </div>
            </div>
            <div class="about__feature">
              <span class="about__feature-icon"><el-icon :size="20"><CircleCheck /></el-icon></span>
              <div>
                <strong>Gerçek Zamanlı Takip</strong>
                <p>Yüklerinizi anlık olarak izleyin</p>
              </div>
            </div>
            <div class="about__feature">
              <span class="about__feature-icon"><el-icon :size="20"><CircleCheck /></el-icon></span>
              <div>
                <strong>Müşteriye Özel Çözümler</strong>
                <p>Her sektöre özel lojistik planlama</p>
              </div>
            </div>
          </div>
          <router-link to="/kurumsal/hakkimizda">
            <el-button type="primary" round style="margin-top: 24px">Daha Fazla Bilgi</el-button>
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  position: relative;
  overflow: hidden;
  background: var(--color-bg);
}

.about__grid {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 64px;
  align-items: center;
}

.about__visual {
  position: relative;
  min-width: 0;
}

.about__img-frame {
  position: relative;
}

.about__img-wrap {
  position: relative;
  z-index: 1;
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  background: #e8edf2;
}

.about__img-wrap img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 0.6s var(--ease-out);
}

.about__visual:hover .about__img-wrap img {
  transform: scale(1.04);
}

.about__badge {
  position: absolute;
  bottom: 20px;
  right: 20px;
  z-index: 2;
  background: var(--color-primary);
  color: #fff;
  padding: 18px 26px;
  border-radius: var(--radius-lg);
  text-align: center;
  box-shadow: 0 12px 32px rgba(6, 26, 46, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(4px);
}

.about__badge-num {
  display: block;
  font-family: var(--font-display);
  font-size: 2.2rem;
  font-weight: 800;
  color: var(--color-accent);
  line-height: 1;
  letter-spacing: -0.02em;
}

.about__badge-text {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  opacity: 0.9;
  margin-top: 4px;
}

.about__content .section-title {
  text-align: left;
}

.about__text {
  color: var(--color-text-muted);
  line-height: 1.8;
  margin-bottom: 16px;
}

.about__features {
  margin-top: 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.about__feature {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.about__feature-icon {
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  border-radius: var(--radius-sm);
  background: var(--color-accent-soft);
  color: var(--color-accent);
  display: flex;
  align-items: center;
  justify-content: center;
}

.about__feature strong {
  display: block;
  color: var(--color-primary);
  font-size: 1rem;
  margin-bottom: 4px;
}

.about__feature p {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  margin: 0;
}

@media (max-width: 900px) {
  .about__grid {
    grid-template-columns: 1fr;
    gap: 48px;
  }

  .about__visual {
    order: -1;
  }

  .about__badge {
    bottom: 14px;
    right: 14px;
    padding: 14px 20px;
  }

  .about__badge-num {
    font-size: 1.8rem;
  }
}
</style>
