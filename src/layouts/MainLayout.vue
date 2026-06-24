<script setup>
import { onMounted } from 'vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import WhatsAppFloat from '@/components/layout/WhatsAppFloat.vue'
import { injectLocalBusinessSchema } from '@/utils/seo'

onMounted(() => injectLocalBusinessSchema())
</script>

<template>
  <div class="site">
    <AppHeader />
    <main>
      <router-view />
    </main>
    <AppFooter />
    <WhatsAppFloat />
  </div>
</template>

<style scoped>
.site {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}
</style>
