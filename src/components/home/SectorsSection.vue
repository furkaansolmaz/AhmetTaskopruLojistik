<script setup>
import * as Icons from '@element-plus/icons-vue'
import { ArrowRight, Van } from '@element-plus/icons-vue'
import { sectors } from '@/data/site'
import RevealHeading from '@/components/motion/RevealHeading.vue'

const getIcon = (name) => Icons[name] || Icons.OfficeBuilding
</script>

<template>
  <section class="section sectors">
    <div class="sectors__glow" v-parallax="65" />
    <div class="container">
      <div class="sectors__inner">
        <div class="sectors__content" v-reveal:left>
          <span class="section-tag">Sektörler</span>
          <RevealHeading
            tag="h2"
            class="section-title"
            :lines="['Hizmet Verdiğimiz', 'Sektörler']"
            :accent="[1]"
          />
          <p class="section-desc sectors__desc">
            Tarım, hayvancılık, yem üretimi ve sanayi sektörlerine özel nakliye ve tedarik çözümleri.
          </p>
          <router-link to="/sektorler">
            <el-button type="warning" round plain>Tüm Sektörler</el-button>
          </router-link>

          <div class="sectors__media">
            <img
              src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=900&q=80"
              alt="Lojistik operasyonları - araç filosu"
              loading="lazy"
            />
            <span class="sectors__media-badge">
              <el-icon><Van /></el-icon>
              Saha operasyonları 7/24 aktif
            </span>
          </div>
        </div>

        <div class="sectors__grid">
          <router-link
            v-for="(sector, i) in sectors"
            :key="sector.name"
            to="/sektorler"
            class="sectors__card"
            v-reveal:scale="(i % 2) * 90 + Math.floor(i / 2) * 60"
            v-tilt="5"
          >
            <span class="sectors__card-icon">
              <el-icon :size="22"><component :is="getIcon(sector.icon)" /></el-icon>
            </span>
            <div class="sectors__card-body">
              <strong>{{ sector.name }}</strong>
              <p>{{ sector.desc }}</p>
            </div>
            <el-icon class="sectors__card-arrow"><ArrowRight /></el-icon>
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sectors {
  position: relative;
  background: linear-gradient(160deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  color: #fff;
  overflow: hidden;
}

.sectors::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px);
  background-size: 26px 26px;
  pointer-events: none;
}

.sectors__glow {
  position: absolute;
  bottom: -20%;
  left: -8%;
  width: 480px;
  height: 480px;
  background: radial-gradient(circle, rgba(237, 125, 24, 0.18) 0%, transparent 65%);
  pointer-events: none;
  will-change: transform;
}

.sectors .section-tag {
  color: var(--color-accent);
}

.sectors .section-title {
  color: #fff;
  text-align: left;
}

.sectors__desc {
  color: rgba(255, 255, 255, 0.7);
  text-align: left;
  margin: 0 0 28px;
}

.sectors__inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 56px;
  align-items: center;
}

.sectors__media {
  position: relative;
  margin-top: 32px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: var(--shadow-lg);
}

.sectors__media img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  display: block;
  transition: transform 0.6s var(--ease-out);
}

.sectors__media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(6, 26, 46, 0.65) 0%, transparent 55%);
  pointer-events: none;
}

.sectors__media:hover img {
  transform: scale(1.05);
}

.sectors__media-badge {
  position: absolute;
  left: 16px;
  bottom: 16px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: var(--radius-pill);
  background: rgba(237, 125, 24, 0.92);
  color: #fff;
  font-size: 0.82rem;
  font-weight: 600;
  box-shadow: var(--shadow-md);
}

.sectors__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.sectors__card {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-lg);
  padding: 22px 22px;
  overflow: hidden;
  transition: transform 0.3s var(--ease-out), background 0.3s, border-color 0.3s;
}

.sectors__card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--color-accent);
  transform: scaleY(0);
  transform-origin: top;
  transition: transform 0.3s var(--ease-out);
}

.sectors__card:hover {
  background: rgba(255, 255, 255, 0.09);
  border-color: rgba(237, 125, 24, 0.45);
}

.sectors__card:hover::before {
  transform: scaleY(1);
}

.sectors__card-icon {
  flex-shrink: 0;
  width: 46px;
  height: 46px;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, rgba(237, 125, 24, 0.22), rgba(237, 125, 24, 0.08));
  border: 1px solid rgba(237, 125, 24, 0.3);
  color: var(--color-accent);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s, color 0.3s;
}

.sectors__card:hover .sectors__card-icon {
  background: var(--color-accent);
  color: #fff;
}

.sectors__card-body {
  flex: 1;
  min-width: 0;
}

.sectors__card-body strong {
  display: block;
  font-size: 1rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 4px;
}

.sectors__card-body p {
  font-size: 0.84rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.62);
  margin: 0;
}

.sectors__card-arrow {
  flex-shrink: 0;
  color: rgba(255, 255, 255, 0.3);
  font-size: 1rem;
  margin-top: 2px;
  transition: color 0.3s, transform 0.3s var(--ease-out);
}

.sectors__card:hover .sectors__card-arrow {
  color: var(--color-accent);
  transform: translateX(3px);
}

@media (max-width: 900px) {
  .sectors__inner {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}

@media (max-width: 560px) {
  .sectors__grid {
    grid-template-columns: 1fr;
  }
}
</style>
