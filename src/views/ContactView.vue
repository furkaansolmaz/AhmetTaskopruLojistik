<script setup>
import PageHero from '@/components/layout/PageHero.vue'
import ContactSection from '@/components/home/ContactSection.vue'
import { googleBusiness } from '@/data/site'
</script>

<template>
  <div>
    <PageHero
      title="İletişim"
      :subtitle="googleBusiness.pageMeta.contact.description"
    />
    <ContactSection />
  </div>
</template>
