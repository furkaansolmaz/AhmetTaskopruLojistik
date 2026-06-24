<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Menu, Close, ArrowDown } from '@element-plus/icons-vue'
import { navItems, getWhatsAppUrl } from '@/data/site'
import AppLogo from '@/components/layout/AppLogo.vue'

const router = useRouter()
const route = useRoute()
const mobileOpen = ref(false)
const scrolled = ref(false)
const whatsappUrl = getWhatsAppUrl()

const onScroll = () => {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => window.removeEventListener('scroll', onScroll))

const navigate = (to) => {
  mobileOpen.value = false
  if (to) router.push(to)
}

const isActive = (item) => {
  if (item.to) return route.path === item.to
  if (item.children) return item.children.some((c) => route.path.startsWith(c.to.split('/').slice(0, -1).join('/') || c.to))
  return false
}
</script>

<template>
  <header class="header" :class="{ 'header--scrolled': scrolled }">
    <div class="container header__inner">
      <router-link to="/" class="logo" @click="mobileOpen = false">
        <AppLogo variant="header" />
      </router-link>

      <nav class="nav">
        <ul class="nav__list">
          <li v-for="item in navItems" :key="item.label" class="nav__item">
            <template v-if="item.children">
              <el-dropdown trigger="hover" :hide-on-click="true">
                <span
                  class="nav__link nav__link--dropdown"
                  :class="{ 'nav__link--active': isActive(item) }"
                >
                  {{ item.label }}
                  <el-icon><ArrowDown /></el-icon>
                </span>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item
                      v-for="child in item.children"
                      :key="child.label"
                      @click="navigate(child.to)"
                    >
                      {{ child.label }}
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </template>
            <router-link
              v-else
              :to="item.to"
              class="nav__link"
              :class="{ 'nav__link--active': route.path === item.to }"
            >
              {{ item.label }}
            </router-link>
          </li>
        </ul>
      </nav>

      <div class="header__actions">
        <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" @click="mobileOpen = false">
          <el-button type="warning" round class="header__cta">Teklif Al</el-button>
        </a>
        <button class="burger" @click="mobileOpen = !mobileOpen" aria-label="Menü">
          <el-icon :size="24">
            <Close v-if="mobileOpen" />
            <Menu v-else />
          </el-icon>
        </button>
      </div>
    </div>

    <div v-if="mobileOpen" class="mobile-nav">
      <template v-for="item in navItems" :key="item.label">
        <div v-if="item.children" class="mobile-nav__group">
          <p class="mobile-nav__title">{{ item.label }}</p>
          <a
            v-for="child in item.children"
            :key="child.label"
            href="#"
            class="mobile-nav__link"
            @click.prevent="navigate(child.to)"
          >
            {{ child.label }}
          </a>
        </div>
        <a
          v-else
          href="#"
          class="mobile-nav__link mobile-nav__link--main"
          @click.prevent="navigate(item.to)"
        >
          {{ item.label }}
        </a>
      </template>
      <a
        :href="whatsappUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="mobile-nav__whatsapp"
        @click="mobileOpen = false"
      >
        Teklif Al (WhatsApp)
      </a>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: #fff;
  border-bottom: 1px solid var(--color-border);
  height: var(--header-height);
  transition: box-shadow 0.3s var(--ease-out), border-color 0.3s;
}

.header--scrolled {
  box-shadow: var(--shadow-sm);
}

.header__inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.logo {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  transition: opacity 0.2s;
}

.logo:hover {
  opacity: 0.92;
}

.nav__list {
  display: flex;
  align-items: center;
  list-style: none;
  gap: 4px;
}

.nav__item {
  display: flex;
  align-items: center;
}

/* el-dropdown wraps its trigger in an inline-block; force it to align
   identically to the plain router-link items */
.nav__item :deep(.el-dropdown),
.nav__item :deep(.el-tooltip__trigger) {
  display: flex;
  align-items: center;
  height: 100%;
}

.nav__link {
  position: relative;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 9px 14px;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--color-text);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: color 0.2s, background 0.2s;
}

.nav__link::after {
  content: '';
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 2px;
  height: 2px;
  border-radius: 2px;
  background: var(--color-accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s var(--ease-out);
}

.nav__link:hover {
  color: var(--color-accent);
}

.nav__link:hover::after,
.nav__link--active::after {
  transform: scaleX(1);
}

.nav__link--active {
  color: var(--color-accent);
}

.nav__link--dropdown {
  outline: none;
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header__cta {
  font-weight: 600;
}

.burger {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--color-primary);
  padding: 4px;
}

.mobile-nav {
  display: none;
  position: absolute;
  top: var(--header-height);
  left: 0;
  right: 0;
  background: #fff;
  border-top: 1px solid var(--color-border);
  padding: 16px 24px 24px;
  box-shadow: var(--shadow-md);
  max-height: calc(100vh - var(--header-height));
  overflow-y: auto;
}

.mobile-nav__group {
  margin-bottom: 16px;
}

.mobile-nav__title {
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-accent);
  margin-bottom: 8px;
}

.mobile-nav__link {
  display: block;
  padding: 10px 0;
  color: var(--color-text);
  border-bottom: 1px solid var(--color-border);
  font-size: 0.95rem;
}

.mobile-nav__link--main {
  font-weight: 600;
  color: var(--color-primary);
}

.mobile-nav__whatsapp {
  display: block;
  margin-top: 16px;
  padding: 14px;
  text-align: center;
  background: #25d366;
  color: #fff;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.95rem;
}

.mobile-nav__whatsapp:hover {
  background: #1ebe57;
  color: #fff;
}

@media (max-width: 1024px) {
  .nav {
    display: none;
  }

  .burger {
    display: flex;
  }

  .mobile-nav {
    display: block;
  }

  .header__cta {
    display: none;
  }
}
</style>
