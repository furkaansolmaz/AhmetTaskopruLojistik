<script setup>
import PageHero from '@/components/layout/PageHero.vue'
import KurumsalSidebar from '@/components/layout/KurumsalSidebar.vue'
</script>

<template>
  <div>
    <PageHero
      title="Misyon & Vizyon"
      subtitle="Nereye gidiyoruz ve bunu nasıl başarıyoruz."
    />

    <section class="section page-content">
      <div class="container">
        <div class="page-grid">
          <KurumsalSidebar />

          <div class="page-main">
            <div class="mission-card" v-reveal:left>
              <span class="mission-card__tag">Misyonumuz</span>
              <h2>Müşterilerimize Güvenilir Nakliye ve Tedarik Sunmak</h2>
              <p>
                Yurtiçi nakliye, kuru yük, sıvı yük, ağır yük ve hammadde taşımacılığı ile
                melas ve yem satışında en yüksek kalite standartlarında hizmet vermek.
                Müşterilerimizin ihtiyaçlarına hızlı ve güvenilir çözümler üretmek temel misyonumuzdur.
              </p>
            </div>

            <div class="mission-card mission-card--vision" v-reveal:right="120">
              <span class="mission-card__tag">Vizyonumuz</span>
              <h2>Yurtiçi Nakliye ve Tedarikte Referans Firma Olmak</h2>
              <p>
                Nakliye ve ticari hizmetlerimizde sektörün güvenilir markası olmak.
                Melas ve yem satışında, taşımacılık operasyonlarımızda müşteri memnuniyetini
                en üst düzeyde tutarak büyümeye devam etmek.
              </p>
            </div>

            <div class="goals">
              <h3>Stratejik Hedeflerimiz</h3>
              <ul>
                <li>Dijital dönüşümü tüm operasyonlara entegre etmek</li>
                <li>Karbon emisyonlarını 2030'a kadar %40 azaltmak</li>
                <li>Depo ağını 20 lojistik merkeze çıkarmak</li>
                <li>Çalışan memnuniyetini sektör ortalamasının üzerine taşımak</li>
                <li>Melas ve yem satış ağını Türkiye genelinde genişletmek</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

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

.mission-card {
  background: var(--color-bg-alt);
  border-radius: 16px;
  padding: 40px;
  margin-bottom: 24px;
  border: 1px solid var(--color-border);
}

.mission-card--vision {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  border: none;
  color: #fff;
}

.mission-card--vision h2,
.mission-card--vision p {
  color: #fff;
}

.mission-card--vision .mission-card__tag {
  background: rgba(230, 126, 34, 0.3);
  color: var(--color-accent);
}

.mission-card__tag {
  display: inline-block;
  background: rgba(230, 126, 34, 0.12);
  color: var(--color-accent);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding: 4px 12px;
  border-radius: 20px;
  margin-bottom: 16px;
}

.mission-card h2 {
  font-size: 1.4rem;
  color: var(--color-primary);
  margin-bottom: 16px;
}

.mission-card p {
  color: var(--color-text-muted);
  line-height: 1.8;
  margin: 0;
}

.mission-card--vision p {
  color: rgba(255, 255, 255, 0.85);
}

.goals h3 {
  font-size: 1.2rem;
  color: var(--color-primary);
  margin: 32px 0 16px;
}

.goals ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.goals li {
  padding: 16px 20px;
  background: var(--color-bg-alt);
  border-radius: 8px;
  border-left: 4px solid var(--color-accent);
  font-size: 0.95rem;
  color: var(--color-text);
}

@media (max-width: 1024px) {
  .page-grid {
    grid-template-columns: 1fr;
  }
}
</style>
