<script setup>
import PageHero from '@/components/layout/PageHero.vue'
import KurumsalSidebar from '@/components/layout/KurumsalSidebar.vue'
import { team } from '@/data/site'
</script>

<template>
  <div>
    <PageHero
      title="Yönetim Ekibimiz"
      subtitle="Deneyimli profesyonellerden oluşan liderlik kadromuz."
    />

    <section class="section page-content">
      <div class="container">
        <div class="page-grid">
          <KurumsalSidebar />

          <div class="page-main">
            <p class="intro">
              Ahmet Taşköprü Lojistik'in kurucusu ve genel müdürü olarak şirketimizin
              stratejik yönünü belirler ve operasyonel mükemmelliği sürdürür.
            </p>

            <div class="team-grid">
              <el-card
                v-for="(member, i) in team"
                :key="member.name"
                shadow="hover"
                class="team-card"
                v-reveal="(i % 2) * 100"
                v-tilt="5"
              >
                <div class="team-card__avatar">
                  {{ member.name.split(' ').map((n) => n[0]).join('') }}
                </div>
                <h3>{{ member.name }}</h3>
                <span class="team-card__role">{{ member.role }}</span>
                <p>{{ member.bio }}</p>
              </el-card>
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

.intro {
  color: var(--color-text-muted);
  line-height: 1.8;
  margin-bottom: 32px;
  font-size: 1.05rem;
}

.team-grid {
  display: flex;
  justify-content: center;
}

.team-card {
  border: none;
  border-radius: 16px;
  text-align: center;
  max-width: 360px;
  width: 100%;
}

.team-card :deep(.el-card__body) {
  padding: 32px 24px;
}

.team-card__avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  color: #fff;
  font-size: 1.5rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
}

.team-card h3 {
  font-size: 1.1rem;
  color: var(--color-primary);
  margin-bottom: 4px;
}

.team-card__role {
  display: block;
  font-size: 0.85rem;
  color: var(--color-accent);
  font-weight: 600;
  margin-bottom: 12px;
}

.team-card p {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  margin: 0;
}

@media (max-width: 1024px) {
  .page-grid {
    grid-template-columns: 1fr;
  }
}
</style>
