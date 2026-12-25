import { createRouter, createWebHistory } from 'vue-router'

const SITE = "Krushn's Devtools"

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue')
    },
    {
      path: '/gradients',
      name: 'gradients',
      meta: { title: 'Gradients' },
      component: () => import('../views/GradientsView.vue')
    },
    {
      path: '/about',
      name: 'about',
      meta: { title: 'About' },
      component: () => import('../views/AboutView.vue')
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      meta: { title: 'Page not found' },
      component: () => import('../views/NotFoundView.vue')
    }
  ]
})

router.afterEach((to) => {
  const title = to.meta.title as string | undefined
  document.title = title ? `${title} · ${SITE}` : SITE
})

export default router
