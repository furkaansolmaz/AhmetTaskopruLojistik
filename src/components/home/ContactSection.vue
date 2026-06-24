<script setup>
import { Phone, Message, Location } from '@element-plus/icons-vue'
import { contact, getWhatsAppUrl } from '@/data/site'
import RevealHeading from '@/components/motion/RevealHeading.vue'
import ParallaxBlob from '@/components/motion/ParallaxBlob.vue'

const whatsappUrl = getWhatsAppUrl()
</script>

<template>
  <section class="section contact">
    <ParallaxBlob color="navy" :speed="40" size="340px" top="5%" left="-10%" />
    <div class="container">
      <div class="section-header" v-reveal>
        <span class="section-tag">İletişim</span>
        <RevealHeading
          tag="h2"
          class="section-title"
          :lines="['Bizimle İletişime', 'Geçin']"
          :accent="[1]"
        />
        <p class="section-desc" v-reveal="200">
          Lojistik ihtiyaçlarınız için bizi arayın veya WhatsApp üzerinden hızlıca teklif alın.
        </p>
      </div>

      <div class="contact__grid">
        <div class="contact__info" v-reveal:left>
          <div class="contact__card" v-tilt="5">
            <el-icon :size="24" color="var(--color-accent)"><Phone /></el-icon>
            <div>
              <strong>Telefon</strong>
              <a :href="`tel:${contact.phone.replace(/\s/g, '')}`">{{ contact.phone }}</a>
            </div>
          </div>
          <div class="contact__card" v-tilt="5" v-reveal="80">
            <el-icon :size="24" color="var(--color-accent)"><Message /></el-icon>
            <div>
              <strong>E-Posta</strong>
              <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
            </div>
          </div>
          <div class="contact__card" v-tilt="5" v-reveal="160">
            <el-icon :size="24" color="var(--color-accent)"><Location /></el-icon>
            <div>
              <strong>Adres</strong>
              <a :href="contact.mapsUrl" target="_blank" rel="noopener noreferrer" class="contact__address-link">
                {{ contact.address }}
              </a>
            </div>
          </div>

          <div class="contact__map" v-reveal="240">
            <iframe
              :src="contact.mapEmbedUrl"
              width="100%"
              height="220"
              style="border: 0; border-radius: 12px"
              loading="lazy"
              title="Konum haritası"
              allowfullscreen
              referrerpolicy="no-referrer-when-downgrade"
            />
            <a
              :href="contact.mapsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="contact__map-link"
            >
              Google Maps'te Aç →
            </a>
          </div>
        </div>

        <div class="contact__cta" v-reveal:right="120">
          <span class="contact__cta-tag">Teklif &amp; Danışmanlık</span>
          <h3>Hızlı Teklif Alın</h3>
          <p>
            Yük türü, güzergâh ve teslimat detaylarınızı WhatsApp üzerinden iletin;
            ekibimiz en kısa sürede size dönüş yapsın.
          </p>
          <ul class="contact__cta-list">
            <li>Yurtiçi nakliye ve taşımacılık</li>
            <li>Melas ve yem satışı</li>
            <li>7/24 operasyon desteği</li>
          </ul>
          <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="contact__cta-btn-wrap">
            <el-button type="warning" size="large" round class="contact__cta-btn">
              WhatsApp ile Teklif Al
            </el-button>
          </a>
          <a :href="`tel:${contact.phone.replace(/\s/g, '')}`" class="contact__call-link">
            veya <strong>{{ contact.phone }}</strong> numarasını ara
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  position: relative;
  overflow: hidden;
  background: var(--color-bg-alt);
}

.contact__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: start;
}

.contact__card {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  padding: 20px;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  margin-bottom: 16px;
  box-shadow: var(--shadow-xs);
  transition: border-color 0.2s, box-shadow 0.2s;
}

.contact__card:hover {
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-sm);
}

.contact__card strong {
  display: block;
  color: var(--color-primary);
  margin-bottom: 4px;
  font-size: 0.9rem;
}

.contact__card a,
.contact__card p {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  margin: 0;
  line-height: 1.5;
}

.contact__address-link {
  display: block;
  transition: color 0.2s;
}

.contact__address-link:hover {
  color: var(--color-accent);
}

.contact__map {
  margin-top: 8px;
  border-radius: 12px;
  overflow: hidden;
}

.contact__map-link {
  display: inline-block;
  margin-top: 10px;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--color-accent);
}

.contact__map-link:hover {
  color: var(--color-accent-hover);
}

.contact__cta {
  position: relative;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: 40px 36px;
  box-shadow: var(--shadow-md);
  overflow: hidden;
}

.contact__cta::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--color-primary), var(--color-accent));
}

.contact__cta-tag {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-accent);
  margin-bottom: 14px;
}

.contact__cta h3 {
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--color-primary);
  margin-bottom: 12px;
}

.contact__cta > p {
  color: var(--color-text-muted);
  line-height: 1.75;
  margin-bottom: 24px;
  font-size: 0.98rem;
}

.contact__cta-list {
  list-style: none;
  padding: 0;
  margin: 0 0 32px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.contact__cta-list li {
  position: relative;
  padding-left: 22px;
  font-size: 0.92rem;
  color: var(--color-text);
}

.contact__cta-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.55em;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-accent);
}

.contact__cta-btn-wrap {
  display: block;
}

.contact__cta-btn {
  width: 100%;
  font-weight: 700;
}

.contact__call-link {
  display: block;
  text-align: center;
  margin-top: 16px;
  font-size: 0.88rem;
  color: var(--color-text-muted) !important;
  transition: color 0.2s;
}

.contact__call-link strong {
  color: var(--color-primary);
  font-weight: 600;
}

.contact__call-link:hover {
  color: var(--color-accent) !important;
}

.contact__call-link:hover strong {
  color: var(--color-accent);
}

@media (max-width: 900px) {
  .contact__grid {
    grid-template-columns: 1fr;
  }
}
</style>
