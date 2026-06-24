<script setup>
import { useRoute } from 'vue-router'
import { kurumsalNav } from '@/data/site'

const route = useRoute()
</script>

<template>
  <aside class="sidebar">
    <h3 class="sidebar__title">Kurumsal</h3>
    <nav class="sidebar__nav">
      <router-link
        v-for="item in kurumsalNav"
        :key="item.to"
        :to="item.to"
        class="sidebar__link"
        :class="{ 'sidebar__link--active': route.path === item.to }"
      >
        {{ item.label }}
      </router-link>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  background: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 24px;
  position: sticky;
  top: calc(var(--header-height) + 24px);
}

.sidebar__title {
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-accent);
  margin-bottom: 16px;
}

.sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sidebar__link {
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--color-text);
  transition: background 0.2s, color 0.2s;
}

.sidebar__link:hover {
  background: rgba(12, 45, 72, 0.06);
  color: var(--color-primary);
}

.sidebar__link--active {
  background: var(--color-primary);
  color: #fff;
}
</style>
