<script setup>
import PageHero from '@/components/layout/PageHero.vue'
import KurumsalSidebar from '@/components/layout/KurumsalSidebar.vue'
</script>

<template>
  <div>
    <PageHero
      title="Sürdürülebilirlik"
      subtitle="Gelecek nesillere daha yaşanabilir bir dünya bırakmak için çalışıyoruz."
    />

    <section class="section page-content">
      <div class="container">
        <div class="page-grid">
          <KurumsalSidebar />

          <div class="page-main">
            <div class="sustain-hero">
              <h2>2030 Yeşil Lojistik Yol Haritamız</h2>
              <p>
                Ahmet Taşköprü Lojistik olarak sürdürülebilirlik sadece bir hedef değil,
                iş yapış biçimimizin temelidir. Karbon ayak izimizi azaltmak, enerji
                verimliliğini artırmak ve döngüsel ekonomiye katkı sağlamak için somut
                adımlar atıyoruz.
              </p>
            </div>

            <div class="sustain-grid">
              <div class="sustain-card" v-reveal:scale v-tilt="6">
                <el-icon :size="32" color="var(--color-accent)"><Sunny /></el-icon>
                <h3>Yenilenebilir Enerji</h3>
                <p>Depolarımızda güneş enerjisi sistemleri kurarak enerji ihtiyacımızın %40'ını karşılıyoruz.</p>
              </div>
              <div class="sustain-card" v-reveal:scale="80" v-tilt="6">
                <el-icon :size="32" color="var(--color-accent)"><Van /></el-icon>
                <h3>Yeşil Filo</h3>
                <p>Euro 6 motorlu araçlar ve elektrikli son mil dağıtım araçlarıyla emisyonlarımızı düşürüyoruz.</p>
              </div>
              <div class="sustain-card" v-reveal:scale="160" v-tilt="6">
                <el-icon :size="32" color="var(--color-accent)"><Refresh /></el-icon>
                <h3>Geri Dönüşüm</h3>
                <p>Palet geri dönüşüm programımızla atık miktarını minimize ediyoruz.</p>
              </div>
              <div class="sustain-card" v-reveal:scale="240" v-tilt="6">
                <el-icon :size="32" color="var(--color-accent)"><DataLine /></el-icon>
                <h3>Karbon Raporlama</h3>
                <p>Tüm operasyonlarımızda karbon ayak izi ölçümü ve şeffaf raporlama yapıyoruz.</p>
              </div>
            </div>

            <div class="targets">
              <h3>2030 Hedeflerimiz</h3>
              <div class="target-bar" v-for="target in targets" :key="target.label">
                <div class="target-bar__header">
                  <span>{{ target.label }}</span>
                  <span>{{ target.percent }}%</span>
                </div>
                <el-progress :percentage="target.percent" :stroke-width="10" color="var(--color-accent)" :show-text="false" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { Sunny, Van, Refresh, DataLine } from '@element-plus/icons-vue'

export default {
  components: { Sunny, Van, Refresh, DataLine },
  data() {
    return {
      targets: [
        { label: 'Karbon Emisyonu Azaltma', percent: 40 },
        { label: 'Yenilenebilir Enerji Kullanımı', percent: 60 },
        { label: 'Geri Dönüştürülebilir Ambalaj', percent: 75 },
        { label: 'Elektrikli Araç Oranı', percent: 30 },
      ],
    }
  },
}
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

.sustain-hero {
  margin-bottom: 40px;
}

.sustain-hero h2 {
  font-size: 1.5rem;
  color: var(--color-primary);
  margin-bottom: 16px;
}

.sustain-hero p {
  color: var(--color-text-muted);
  line-height: 1.8;
}

.sustain-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 40px;
}

.sustain-card {
  background: var(--color-bg-alt);
  border-radius: 12px;
  padding: 28px;
  border: 1px solid var(--color-border);
}

.sustain-card h3 {
  font-size: 1.05rem;
  color: var(--color-primary);
  margin: 12px 0 8px;
}

.sustain-card p {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

.targets h3 {
  font-size: 1.2rem;
  color: var(--color-primary);
  margin-bottom: 20px;
}

.target-bar {
  margin-bottom: 20px;
}

.target-bar__header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-text);
}

@media (max-width: 1024px) {
  .page-grid {
    grid-template-columns: 1fr;
  }

  .sustain-grid {
    grid-template-columns: 1fr;
  }
}
</style>
