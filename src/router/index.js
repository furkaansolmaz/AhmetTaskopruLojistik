import { createRouter, createWebHistory } from 'vue-router'
import { setPageMeta, getRouteMeta } from '@/utils/seo'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      component: () => import('@/layouts/MainLayout.vue'),
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('@/views/HomeView.vue'),
          meta: { title: 'Ana Sayfa' },
        },
        {
          path: 'kurumsal/hakkimizda',
          name: 'about',
          component: () => import('@/views/kurumsal/AboutView.vue'),
          meta: { title: 'Hakkımızda', breadcrumb: ['Kurumsal', 'Hakkımızda'] },
        },
        {
          path: 'kurumsal/misyon-vizyon',
          name: 'mission',
          component: () => import('@/views/kurumsal/MissionVisionView.vue'),
          meta: { title: 'Misyon & Vizyon', breadcrumb: ['Kurumsal', 'Misyon & Vizyon'] },
        },
        {
          path: 'kurumsal/yonetim-ekibi',
          name: 'team',
          component: () => import('@/views/kurumsal/TeamView.vue'),
          meta: { title: 'Yönetim Ekibimiz', breadcrumb: ['Kurumsal', 'Yönetim Ekibimiz'] },
        },
        {
          path: 'kurumsal/surdurulebilirlik',
          name: 'sustainability',
          component: () => import('@/views/kurumsal/SustainabilityView.vue'),
          meta: { title: 'Sürdürülebilirlik', breadcrumb: ['Kurumsal', 'Sürdürülebilirlik'] },
        },
        {
          path: 'kurumsal/belgelerimiz',
          name: 'certificates',
          component: () => import('@/views/kurumsal/CertificatesView.vue'),
          meta: { title: 'Belgelerimiz', breadcrumb: ['Kurumsal', 'Belgelerimiz'] },
        },
        {
          path: 'hizmetler',
          name: 'services',
          component: () => import('@/views/ServicesView.vue'),
          meta: { title: 'Hizmetlerimiz', breadcrumb: ['Hizmetlerimiz'] },
        },
        {
          path: 'hizmetler/:slug',
          name: 'service-detail',
          component: () => import('@/views/ServiceDetailView.vue'),
          meta: { title: 'Hizmet Detayı' },
        },
        {
          path: 'cozumler',
          redirect: '/hizmetler',
        },
        {
          path: 'cozumler/:slug',
          redirect: '/hizmetler',
        },
        {
          path: 'sektorler',
          name: 'sectors',
          component: () => import('@/views/SectorsView.vue'),
          meta: { title: 'Sektörler', breadcrumb: ['Sektörler'] },
        },
        {
          path: 'haberler',
          redirect: '/',
        },
        {
          path: 'haberler/:slug',
          redirect: '/',
        },
        {
          path: 'iletisim',
          name: 'contact',
          component: () => import('@/views/ContactView.vue'),
          meta: { title: 'İletişim', breadcrumb: ['İletişim'] },
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

router.beforeEach((to) => {
  setPageMeta(getRouteMeta(to))
})

export default router
