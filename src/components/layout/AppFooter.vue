<script setup>
import { contact, footerLinks, googleBusiness } from '@/data/site'
import AppLogo from '@/components/layout/AppLogo.vue'
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          <router-link to="/" class="footer__logo">
            <AppLogo variant="footer" />
          </router-link>
          <p class="footer__desc">{{ googleBusiness.shortDescription }}</p>
        </div>

        <div class="footer__col">
          <h4>Kurumsal</h4>
          <ul>
            <li v-for="link in footerLinks.kurumsal" :key="link.label">
              <router-link :to="link.to">{{ link.label }}</router-link>
            </li>
          </ul>
        </div>

        <div class="footer__col">
          <h4>Hizmetler</h4>
          <ul>
            <li v-for="link in footerLinks.hizmetler" :key="link.label">
              <router-link :to="link.to">{{ link.label }}</router-link>
            </li>
          </ul>
        </div>

        <div class="footer__col footer__contact">
          <h4>İletişim</h4>
          <p>
            <a :href="contact.mapsUrl" target="_blank" rel="noopener noreferrer">{{ contact.address }}</a>
          </p>
          <p>
            <a :href="`tel:${contact.phone.replace(/\s/g, '')}`">{{ contact.phone }}</a>
          </p>
          <p>
            <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
          </p>
        </div>
      </div>

      <div class="footer__bottom">
        <p>© {{ new Date().getFullYear() }} Ahmet Taşköprü Lojistik. Tüm hakları saklıdır.</p>
        <div class="footer__legal">
          <a href="#">Gizlilik Politikası</a>
          <a href="#">Kullanım Şartları</a>
          <a href="#">KVKK</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  background: linear-gradient(180deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  color: rgba(255, 255, 255, 0.85);
  padding: 72px 0 0;
}

.footer::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--color-accent), #ffb066, var(--color-accent));
}

.footer__grid {
  display: grid;
  grid-template-columns: 1.5fr repeat(3, 1fr);
  gap: 40px;
  padding-bottom: 48px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

.footer__logo {
  display: inline-flex;
  margin-bottom: 20px;
}

.footer__desc {
  font-size: 0.9rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.65);
}

.footer__col h4 {
  color: #fff;
  font-size: 0.9rem;
  margin-bottom: 16px;
  font-weight: 600;
}

.footer__col ul {
  list-style: none;
}

.footer__col li {
  margin-bottom: 10px;
}

.footer__col a {
  display: inline-block;
  font-size: 0.88rem;
  color: rgba(255, 255, 255, 0.65);
  transition: color 0.2s, transform 0.2s var(--ease-out);
}

.footer__col a:hover {
  color: var(--color-accent);
  transform: translateX(4px);
}

.footer__contact p {
  font-size: 0.88rem;
  margin-bottom: 10px;
  color: rgba(255, 255, 255, 0.65);
  line-height: 1.6;
}

.footer__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 0;
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.5);
  flex-wrap: wrap;
  gap: 12px;
}

.footer__legal {
  display: flex;
  gap: 20px;
}

.footer__legal a {
  color: rgba(255, 255, 255, 0.5);
  transition: color 0.2s;
}

.footer__legal a:hover {
  color: var(--color-accent);
}

@media (max-width: 1024px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
  }

  .footer__brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 600px) {
  .footer__grid {
    grid-template-columns: 1fr;
  }
}
</style>
