<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { CircleCheckFilled } from '@element-plus/icons-vue'
import AppLogo from '@/components/layout/AppLogo.vue'
import RevealHeading from '@/components/motion/RevealHeading.vue'
import TiltCard from '@/components/motion/TiltCard.vue'
import ParallaxBlob from '@/components/motion/ParallaxBlob.vue'
import { googleBusiness } from '@/data/site'

const router = useRouter()
const hero = ref(null)

const cards = [
  { num: '81', label: 'İle Teslimat' },
  { num: '7/24', label: 'Operasyon Desteği' },
  { num: '%99', label: 'Zamanında Teslimat' },
]

let onMove = null

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || !hero.value || window.matchMedia('(hover: none)').matches) return

  onMove = (e) => {
    const r = hero.value.getBoundingClientRect()
    const mx = (e.clientX - r.left) / r.width - 0.5
    const my = (e.clientY - r.top) / r.height - 0.5
    hero.value.style.setProperty('--mx', mx.toFixed(4))
    hero.value.style.setProperty('--my', my.toFixed(4))
  }
  hero.value.addEventListener('mousemove', onMove)
})

onUnmounted(() => {
  if (hero.value && onMove) hero.value.removeEventListener('mousemove', onMove)
})
</script>

<template>
  <section class="hero" ref="hero">
    <div class="hero__bg" v-parallax="55">
      <div class="hero__bg-img" />
      <div class="hero__bg-overlay" />
    </div>
    <div class="hero__glow" v-parallax="90" />
    <ParallaxBlob color="accent" :speed="70" size="560px" top="-15%" right="-8%" />
    <ParallaxBlob color="light" :speed="40" size="320px" bottom="10%" left="-6%" />

    <div class="container hero__content">
      <div class="hero__text">
        <span class="hero__tag" v-reveal>{{ googleBusiness.heroTag }}</span>
        <RevealHeading
          tag="h1"
          class="hero__title"
          :lines="googleBusiness.heroTitle"
          :accent="[1]"
        />
        <p v-reveal="280">{{ googleBusiness.heroText }}</p>
        <div class="hero__actions" v-reveal="420">
          <el-button type="warning" size="large" round @click="router.push('/hizmetler')">
            Hizmetlerimizi Keşfedin
          </el-button>
          <el-button size="large" round plain class="hero__btn-outline" @click="router.push('/iletisim')">
            Bize Ulaşın
          </el-button>
        </div>
        <div class="hero__trust" v-reveal="520">
          <el-icon><CircleCheckFilled /></el-icon>
          <span>ISO sertifikalı · K Belgeli · ADR yetkili operasyonlar</span>
        </div>
      </div>

      <div class="hero__visual" v-reveal:right="180">
        <div class="hero__logo-wrap" v-tilt="4">
          <AppLogo variant="hero" />
        </div>
        <div class="hero__cards">
          <TiltCard
            v-for="(card, i) in cards"
            :key="card.label"
            :max-tilt="9"
            :padding="false"
            class="hero__card-shell"
            v-reveal="240 + i * 100"
          >
            <div class="hero__card">
              <span class="hero__card-num">{{ card.num }}</span>
              <span class="hero__card-label">{{ card.label }}</span>
            </div>
          </TiltCard>
        </div>
      </div>
    </div>

    <div class="hero__scroll" aria-hidden="true">
      <span class="hero__scroll-line" />
      <span class="hero__scroll-text">Keşfet</span>
    </div>
  </section>
</template>

<style scoped>
.hero {
  --mx: 0;
  --my: 0;
  position: relative;
  min-height: 92vh;
  min-height: 92dvh;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding: 110px 0 88px;
}

.hero__bg {
  position: absolute;
  inset: -8% 0;
  z-index: 0;
  will-change: transform;
}

.hero__bg-img {
  position: absolute;
  inset: 0;
  background: url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1600&q=80') center/cover no-repeat;
  transform: scale(1.08) translate3d(calc(var(--mx) * -18px), calc(var(--my) * -12px), 0);
  animation: hero-kenburns 24s ease-in-out infinite alternate;
  transition: transform 0.15s ease-out;
}

.hero__bg-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(105deg, rgba(6, 26, 46, 0.94) 0%, rgba(10, 37, 64, 0.86) 42%, rgba(20, 80, 122, 0.68) 100%);
}

.hero__bg-overlay::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.055) 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: linear-gradient(to bottom, #000 0%, transparent 85%);
}

@keyframes hero-kenburns {
  from { transform: scale(1.06) translate3d(0, 0, 0); }
  to { transform: scale(1.14) translate3d(-1.5%, -1%, 0); }
}

.hero__glow {
  position: absolute;
  top: -12%;
  right: -6%;
  width: 540px;
  height: 540px;
  background: radial-gradient(circle, rgba(237, 125, 24, 0.32) 0%, transparent 65%);
  z-index: 0;
  pointer-events: none;
  transform: translate3d(calc(var(--mx) * 28px), calc(var(--my) * 22px), 0);
  transition: transform 0.18s ease-out;
  will-change: transform;
}

.hero__content {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1.05fr auto;
  gap: 56px;
  align-items: center;
}

.hero__tag {
  display: inline-block;
  background: rgba(237, 125, 24, 0.16);
  border: 1px solid rgba(237, 125, 24, 0.35);
  color: #ffb066;
  padding: 7px 18px;
  border-radius: var(--radius-pill);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 24px;
}

.hero__title {
  font-size: clamp(2.3rem, 5vw, 3.65rem);
  font-weight: 800;
  color: #fff;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin-bottom: 22px;
}

.hero__text p {
  font-size: 1.12rem;
  color: rgba(255, 255, 255, 0.82);
  line-height: 1.75;
  max-width: 540px;
  margin-bottom: 34px;
}

.hero__actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.hero__btn-outline {
  color: #fff !important;
  border-color: rgba(255, 255, 255, 0.45) !important;
  background: rgba(255, 255, 255, 0.04) !important;
  backdrop-filter: blur(4px);
}

.hero__btn-outline:hover {
  border-color: #fff !important;
  background: rgba(255, 255, 255, 0.14) !important;
}

.hero__trust {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 30px;
  color: rgba(255, 255, 255, 0.65);
  font-size: 0.88rem;
  font-weight: 500;
}

.hero__trust .el-icon {
  color: #4ade80;
  font-size: 1.1rem;
}

.hero__visual {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
}

.hero__logo-wrap {
  border-radius: var(--radius-xl);
  padding: 8px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(8px);
}

.hero__cards {
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
}

.hero__card-shell {
  border-radius: var(--radius-lg);
}

.hero__card {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: var(--radius-lg);
  padding: 22px 36px;
  text-align: center;
  min-width: 200px;
  transition: background 0.3s, border-color 0.3s;
}

.hero__card-shell:hover .hero__card {
  background: rgba(255, 255, 255, 0.13);
  border-color: rgba(237, 125, 24, 0.45);
}

.hero__card-num {
  display: block;
  font-family: var(--font-display);
  font-size: 2.1rem;
  font-weight: 800;
  color: var(--color-accent);
  line-height: 1;
  margin-bottom: 8px;
}

.hero__card-label {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.78);
  font-weight: 500;
}

.hero__scroll {
  position: absolute;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  opacity: 0.55;
}

.hero__scroll-line {
  width: 1px;
  height: 48px;
  background: linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.7));
  animation: scroll-pulse 2s ease-in-out infinite;
}

.hero__scroll-text {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.6);
}

@keyframes scroll-pulse {
  0%, 100% { transform: scaleY(0.6); opacity: 0.4; }
  50% { transform: scaleY(1); opacity: 1; }
}

@media (max-width: 900px) {
  .hero {
    min-height: auto;
    padding: 96px 0 72px;
  }

  .hero__content {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .hero__cards {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .hero__card {
    flex: 1;
    min-width: 140px;
    padding: 18px;
  }

  .hero__scroll {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__bg-img {
    animation: none;
    transform: none;
  }

  .hero__glow {
    transform: none;
  }

  .hero__scroll-line {
    animation: none;
  }
}
</style>
